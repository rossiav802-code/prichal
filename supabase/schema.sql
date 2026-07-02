create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  created_at timestamptz default now()
);

create table posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references profiles(id) on delete cascade,
  content text not null,
  created_at timestamptz default now()
);

create table likes (
  post_id uuid not null references posts(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (post_id, user_id)
);

create table comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references posts(id) on delete cascade,
  author_id uuid not null references profiles(id) on delete cascade,
  text text not null,
  created_at timestamptz default now()
);

alter table profiles enable row level security;
alter table posts enable row level security;
alter table likes enable row level security;
alter table comments enable row level security;

create policy "profiles are readable by anyone" on profiles for select using (true);
create policy "posts are readable by anyone" on posts for select using (true);
create policy "users insert own posts" on posts for insert with check (auth.uid() = author_id);

create policy "likes are readable by anyone" on likes for select using (true);
create policy "users manage own likes" on likes for insert with check (auth.uid() = user_id);
create policy "users remove own likes" on likes for delete using (auth.uid() = user_id);

create policy "comments are readable by anyone" on comments for select using (true);
create policy "users insert own comments" on comments for insert with check (auth.uid() = author_id);

create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1))
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
