-- 011_events.sql
-- User events, analytics logs, and account deletion procedures

CREATE TABLE IF NOT EXISTS public.user_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  event_name TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_user_events_name ON public.user_events(event_name);
CREATE INDEX IF NOT EXISTS idx_user_events_user ON public.user_events(user_id);
CREATE INDEX IF NOT EXISTS idx_user_events_created_at ON public.user_events(created_at DESC);

-- Secure stored procedure to completely delete user account and cascading data
CREATE OR REPLACE FUNCTION public.delete_user_account(p_user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  -- Verify caller is the owner or super_admin
  IF auth.uid() != p_user_id AND (SELECT role FROM public.profiles WHERE id = auth.uid()) != 'super_admin' THEN
    RAISE EXCEPTION 'Não autorizado a excluir esta conta';
  END IF;

  -- Cascading deletes will trigger via foreign keys on:
  -- profiles, favorites, notes, reading_progress, reading_history, studies, ai_conversations, ai_messages, ai_usage, quiz_attempts
  DELETE FROM public.profiles WHERE id = p_user_id;
  
  RETURN TRUE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
