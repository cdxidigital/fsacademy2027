alter table profiles add column if not exists company text not null default 'solo';

alter table profiles drop constraint if exists profiles_company_check;
alter table profiles add constraint profiles_company_check check (company in ('solo', 'couple', 'group'));

create table if not exists circles (
  code text primary key,
  host_user_id text not null references profiles(user_id) on delete cascade,
  company text not null check (company in ('couple', 'group')),
  lesson_id text not null,
  created_at text not null,
  updated_at text not null
);

create table if not exists circle_members (
  code text not null references circles(code) on delete cascade,
  user_id text not null references profiles(user_id) on delete cascade,
  joined_at text not null,
  primary key (code, user_id)
);

create index if not exists circle_members_user_idx on circle_members (user_id);
