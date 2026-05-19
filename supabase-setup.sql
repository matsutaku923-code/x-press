-- =============================================
-- X-Press: Supabase Database Setup
-- Run this in the Supabase SQL Editor
-- =============================================

-- Create posts table
create table public.posts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  user_email text,
  content text not null check (char_length(content) <= 280),
  created_at timestamptz default now() not null
);

-- Enable RLS
alter table public.posts enable row level security;

-- Anyone (including anonymous) can read posts
create policy "Posts are publicly readable"
  on public.posts for select
  using (true);

-- Authenticated users can insert their own posts
create policy "Users can create their own posts"
  on public.posts for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Users can delete their own posts
create policy "Users can delete their own posts"
  on public.posts for delete
  to authenticated
  using (auth.uid() = user_id);

-- =============================================
-- Trigger: auto-fill user_email on insert
-- =============================================
create or replace function public.fill_post_user_email()
returns trigger as $$
begin
  new.user_email := (
    select email from auth.users where id = new.user_id
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_post_insert
  before insert on public.posts
  for each row execute procedure public.fill_post_user_email();

-- =============================================
-- Enable Realtime
-- =============================================
alter publication supabase_realtime add table public.posts;
