-- Paper Soccer 2: código de invitación para usar el guardado en la nube.
-- Pegar en Supabase > SQL Editor > Run (después de story_saves.sql).
-- El código NO va en este archivo: el hash se carga aparte (ver el final).

create extension if not exists pgcrypto with schema extensions;
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- hash bcrypt del código (una sola fila)
create table if not exists private.invite_code (
    id int primary key default 1 check (id = 1),
    code_hash text not null
);

-- intentos fallidos por usuario (5 por hora)
create table if not exists private.invite_attempts (
    user_id uuid primary key references auth.users (id) on delete cascade,
    attempts int not null default 0,
    window_start timestamptz not null default now()
);

-- usuarios que ya ingresaron el código
create table if not exists public.enabled_users (
    user_id uuid primary key references auth.users (id) on delete cascade,
    enabled_at timestamptz not null default now()
);
alter table public.enabled_users enable row level security;
drop policy if exists "own enabled select" on public.enabled_users;
create policy "own enabled select" on public.enabled_users
    for select using (auth.uid() = user_id);

-- valida el código: devuelve 'ok', 'wrong' o 'locked'
create or replace function public.redeem_invite(code text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
    uid uuid := auth.uid();
    row_attempts private.invite_attempts%rowtype;
    matches boolean;
begin
    if uid is null then
        return 'wrong';
    end if;
    if exists (select 1 from public.enabled_users where user_id = uid) then
        return 'ok';
    end if;

    insert into private.invite_attempts (user_id) values (uid) on conflict (user_id) do nothing;
    select * into row_attempts from private.invite_attempts where user_id = uid for update;
    if row_attempts.window_start < now() - interval '1 hour' then
        update private.invite_attempts set attempts = 0, window_start = now() where user_id = uid;
        row_attempts.attempts := 0;
    end if;
    if row_attempts.attempts >= 5 then
        return 'locked';
    end if;

    -- misma normalización que al cargar el hash: sin espacios en los bordes, Unicode NFC, minúsculas
    select extensions.crypt(lower(normalize(btrim(coalesce(code, '')), NFC)), code_hash) = code_hash
        into matches
        from private.invite_code where id = 1;

    if coalesce(matches, false) then
        insert into public.enabled_users (user_id) values (uid) on conflict (user_id) do nothing;
        delete from private.invite_attempts where user_id = uid;
        return 'ok';
    end if;
    update private.invite_attempts set attempts = attempts + 1 where user_id = uid;
    return 'wrong';
end;
$$;
revoke all on function public.redeem_invite(text) from public, anon;
grant execute on function public.redeem_invite(text) to authenticated;

-- story_saves: solo usuarios habilitados
drop policy if exists "own story select" on public.story_saves;
drop policy if exists "own story insert" on public.story_saves;
drop policy if exists "own story update" on public.story_saves;
create policy "own story select" on public.story_saves
    for select using (auth.uid() = user_id
        and exists (select 1 from public.enabled_users e where e.user_id = auth.uid()));
create policy "own story insert" on public.story_saves
    for insert with check (auth.uid() = user_id
        and exists (select 1 from public.enabled_users e where e.user_id = auth.uid()));
create policy "own story update" on public.story_saves
    for update using (auth.uid() = user_id
        and exists (select 1 from public.enabled_users e where e.user_id = auth.uid()))
    with check (auth.uid() = user_id);

-- cargar o cambiar el código (correr aparte, reemplazando TU-CODIGO; no commitear el código):
-- insert into private.invite_code (id, code_hash)
-- values (1, extensions.crypt(lower(normalize(btrim('TU-CODIGO'), NFC)), extensions.gen_salt('bf')))
-- on conflict (id) do update set code_hash = excluded.code_hash;
