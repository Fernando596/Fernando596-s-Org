-- 009_ai.sql
-- AI Conversations, Messages, and Atomic Usage Tracking

CREATE TABLE IF NOT EXISTS public.ai_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL DEFAULT 'Nova Conversa Bíblica',
  context TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ai_conversations_user ON public.ai_conversations(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_conversations_updated ON public.ai_conversations(updated_at DESC);

DROP TRIGGER IF EXISTS trg_ai_conversations_updated_at ON public.ai_conversations;
CREATE TRIGGER trg_ai_conversations_updated_at
BEFORE UPDATE ON public.ai_conversations
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE IF NOT EXISTS public.ai_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES public.ai_conversations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  model TEXT DEFAULT 'gemini-2.5-flash',
  tokens_input INT DEFAULT 0,
  tokens_output INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ai_messages_conv ON public.ai_messages(conversation_id, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_ai_messages_user ON public.ai_messages(user_id);

CREATE TABLE IF NOT EXISTS public.ai_usage (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  feature ai_feature_type NOT NULL,
  model TEXT DEFAULT 'gemini-2.5-flash' NOT NULL,
  request_count INT DEFAULT 1 NOT NULL,
  tokens_input INT DEFAULT 0 NOT NULL,
  tokens_output INT DEFAULT 0 NOT NULL,
  period_start TIMESTAMPTZ NOT NULL,
  period_end TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ai_usage_user_period ON public.ai_usage(user_id, period_start, period_end);
CREATE INDEX IF NOT EXISTS idx_ai_usage_feature ON public.ai_usage(user_id, feature);

-- Stored procedure for atomic usage verification & consumption
CREATE OR REPLACE FUNCTION public.consume_ai_usage(
  p_user_id UUID,
  p_feature ai_feature_type,
  p_model TEXT DEFAULT 'gemini-2.5-flash',
  p_tokens_input INT DEFAULT 0,
  p_tokens_output INT DEFAULT 0
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_plan_slug TEXT;
  v_limit INT;
  v_current_usage INT;
  v_period_start TIMESTAMPTZ;
  v_period_end TIMESTAMPTZ;
  v_sub_plan_id UUID;
BEGIN
  -- Strict caller verification
  IF auth.uid() IS NULL OR (auth.uid() <> p_user_id AND NOT EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
  )) THEN
    RAISE EXCEPTION 'Não autorizado';
  END IF;

  -- Determine current monthly period
  v_period_start := date_trunc('month', NOW());
  v_period_end := (date_trunc('month', NOW()) + INTERVAL '1 month - 1 second');

  -- Get user active subscription or default to FREE plan
  SELECT s.plan_id INTO v_sub_plan_id
  FROM public.subscriptions s
  WHERE s.user_id = p_user_id AND s.status = 'active'
  ORDER BY s.created_at DESC
  LIMIT 1;

  -- Determine feature limit based on plan
  IF p_feature = 'study' THEN
    IF v_sub_plan_id IS NOT NULL THEN
      SELECT slug, study_generation_limit INTO v_plan_slug, v_limit FROM public.plans WHERE id = v_sub_plan_id;
    ELSE
      SELECT slug, study_generation_limit INTO v_plan_slug, v_limit FROM public.plans WHERE slug = 'FREE' LIMIT 1;
    END IF;
  ELSIF p_feature = 'quiz' THEN
    IF v_sub_plan_id IS NOT NULL THEN
      SELECT slug, quiz_generation_limit INTO v_plan_slug, v_limit FROM public.plans WHERE id = v_sub_plan_id;
    ELSE
      SELECT slug, quiz_generation_limit INTO v_plan_slug, v_limit FROM public.plans WHERE slug = 'FREE' LIMIT 1;
    END IF;
  ELSE
    IF v_sub_plan_id IS NOT NULL THEN
      SELECT slug, ai_questions_limit INTO v_plan_slug, v_limit FROM public.plans WHERE id = v_sub_plan_id;
    ELSE
      SELECT slug, ai_questions_limit INTO v_plan_slug, v_limit FROM public.plans WHERE slug = 'FREE' LIMIT 1;
    END IF;
  END IF;

  -- Fallbacks if plans not yet populated
  IF v_plan_slug IS NULL THEN
    v_plan_slug := 'FREE';
    v_limit := CASE WHEN p_feature = 'study' THEN 5 WHEN p_feature = 'quiz' THEN 10 ELSE 20 END;
  END IF;

  -- Calculate usage in the current period for this specific feature
  SELECT COALESCE(SUM(request_count), 0) INTO v_current_usage
  FROM public.ai_usage
  WHERE user_id = p_user_id
    AND feature = p_feature
    AND created_at >= v_period_start
    AND created_at <= v_period_end;

  -- Check if limit exceeded
  IF v_current_usage >= v_limit THEN
    RETURN jsonb_build_object(
      'allowed', false,
      'plan', v_plan_slug,
      'feature', p_feature,
      'current_usage', v_current_usage,
      'limit', v_limit,
      'period_end', v_period_end,
      'message', 'Limite atingido para esta funcionalidade de IA no seu plano atual.'
    );
  END IF;

  -- Atomic insert to record consumption
  INSERT INTO public.ai_usage (
    user_id,
    feature,
    model,
    request_count,
    tokens_input,
    tokens_output,
    period_start,
    period_end
  )
  VALUES (
    p_user_id,
    p_feature,
    p_model,
    1,
    p_tokens_input,
    p_tokens_output,
    v_period_start,
    v_period_end
  );

  RETURN jsonb_build_object(
    'allowed', true,
    'plan', v_plan_slug,
    'current_usage', v_current_usage + 1,
    'limit', v_limit,
    'remaining', GREATEST(0, v_limit - (v_current_usage + 1)),
    'period_end', v_period_end
  );
END;
$$;
