-- Paper Soccer 2: una Story guardada por usuario (login con Google).
-- Pegar en Supabase > SQL Editor > New query > Run.
create table if not exists public.story_saves (
    user_id uuid primary key references auth.users (id) on delete cascade,
    data jsonb not null,
    updated_at timestamptz not null default now()
);

alter table public.story_saves enable row level security;

-- cada usuario solo ve y escribe su propia fila
create policy "own story select" on public.story_saves
    for select using (auth.uid() = user_id);
create policy "own story insert" on public.story_saves
    for insert with check (auth.uid() = user_id);
create policy "own story update" on public.story_saves
    for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
