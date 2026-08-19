-- 012_rls.sql
-- Enable Row Level Security (RLS) and define granular security policies

-- 1. Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own profile or public basic info" ON public.profiles;
CREATE POLICY "Users can view their own profile or public basic info"
ON public.profiles FOR SELECT
USING (auth.uid() = id OR true);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE
USING (auth.uid() = id)
WITH CHECK (
  auth.uid() = id 
  -- Users cannot elevate their own role
  AND role = (SELECT role FROM public.profiles WHERE id = auth.uid())
);

-- 2. Plans (Public Read)
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view active plans" ON public.plans;
CREATE POLICY "Anyone can view active plans"
ON public.plans FOR SELECT
USING (is_active = true);

-- 3. Subscriptions (User owns their subscriptions)
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own subscriptions" ON public.subscriptions;
CREATE POLICY "Users can view their own subscriptions"
ON public.subscriptions FOR SELECT
USING (auth.uid() = user_id);

-- 4. Favorites (Private to user)
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own favorites" ON public.favorites;
CREATE POLICY "Users can view their own favorites"
ON public.favorites FOR SELECT
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own favorites" ON public.favorites;
CREATE POLICY "Users can insert their own favorites"
ON public.favorites FOR INSERT
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own favorites" ON public.favorites;
CREATE POLICY "Users can delete their own favorites"
ON public.favorites FOR DELETE
USING (auth.uid() = user_id);

-- 5. Notes (Private to user)
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own notes" ON public.notes;
CREATE POLICY "Users can view their own notes"
ON public.notes FOR SELECT
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own notes" ON public.notes;
CREATE POLICY "Users can insert their own notes"
ON public.notes FOR INSERT
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own notes" ON public.notes;
CREATE POLICY "Users can update their own notes"
ON public.notes FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own notes" ON public.notes;
CREATE POLICY "Users can delete their own notes"
ON public.notes FOR DELETE
USING (auth.uid() = user_id);

-- 6. Reading Plans (Public Read) & Progress (Private User)
ALTER TABLE public.reading_plans ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public can view reading plans" ON public.reading_plans;
CREATE POLICY "Public can view reading plans"
ON public.reading_plans FOR SELECT
USING (is_public = true);

ALTER TABLE public.reading_progress ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users manage their own reading progress" ON public.reading_progress;
CREATE POLICY "Users manage their own reading progress"
ON public.reading_progress FOR ALL
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

ALTER TABLE public.reading_history ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users manage their own reading history" ON public.reading_history;
CREATE POLICY "Users manage their own reading history"
ON public.reading_history FOR ALL
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- 7. Studies
ALTER TABLE public.studies ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users manage their own studies" ON public.studies;
CREATE POLICY "Users manage their own studies"
ON public.studies FOR ALL
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- 8. AI Conversations & Messages
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users manage their AI conversations" ON public.ai_conversations;
CREATE POLICY "Users manage their AI conversations"
ON public.ai_conversations FOR ALL
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

ALTER TABLE public.ai_messages ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users manage their AI messages" ON public.ai_messages;
CREATE POLICY "Users manage their AI messages"
ON public.ai_messages FOR ALL
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id AND role != 'system');

-- 9. AI Usage (Read only by user, inserted/updated via security definer function)
ALTER TABLE public.ai_usage ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can view their own AI usage" ON public.ai_usage;
CREATE POLICY "Users can view their own AI usage"
ON public.ai_usage FOR SELECT
USING (auth.uid() = user_id);

-- 10. Quizzes (Public Read) & Attempts (User Private/Ranking Public)
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public can view quizzes" ON public.quizzes;
CREATE POLICY "Public can view quizzes"
ON public.quizzes FOR SELECT
USING (is_public = true);

ALTER TABLE public.quiz_questions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public can view quiz questions" ON public.quiz_questions;
CREATE POLICY "Public can view quiz questions"
ON public.quiz_questions FOR SELECT
USING (true);

ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users view their own quiz attempts or leaderboard" ON public.quiz_attempts;
CREATE POLICY "Users view their own quiz attempts or leaderboard"
ON public.quiz_attempts FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Users insert their own quiz attempts" ON public.quiz_attempts;
CREATE POLICY "Users insert their own quiz attempts"
ON public.quiz_attempts FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- 11. User Events
ALTER TABLE public.user_events ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users insert own events" ON public.user_events;
CREATE POLICY "Users insert own events"
ON public.user_events FOR INSERT
WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

DROP POLICY IF EXISTS "Users view own events" ON public.user_events;
CREATE POLICY "Users view own events"
ON public.user_events FOR SELECT
USING (auth.uid() = user_id);
