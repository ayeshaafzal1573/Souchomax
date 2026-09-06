-- Corporate/business accounts: a flag + optional business name + a discount
-- percentage the admin can grant (applied at checkout pricing time).
alter table public.profiles
  add column if not exists is_corporate boolean not null default false,
  add column if not exists business_name text,
  add column if not exists discount_percent numeric(5, 2) not null default 0
    check (discount_percent >= 0 and discount_percent <= 100);

-- Admins need to read/update any profile to manage corporate accounts —
-- the original policies only covered a user's own row.
drop policy if exists "profiles_admin_write" on public.profiles;
create policy "profiles_admin_write" on public.profiles
  for update using (public.is_admin()) with check (public.is_admin());

-- Copy the email onto the profile too, so the admin customer list has
-- something to identify an account by (auth.users isn't readable from the
-- client, even for admins, without the service-role key).
alter table public.profiles add column if not exists email text;

update public.profiles p set email = u.email
  from auth.users u
  where p.id = u.id and p.email is null;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.email);
  return new;
end;
$$;
