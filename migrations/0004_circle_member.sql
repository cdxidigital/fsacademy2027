-- One circle per adult. Keep the earliest seat if a race ever wrote two.
delete from circle_members a
using circle_members b
where a.user_id = b.user_id
  and a.ctid > b.ctid;

create unique index if not exists circle_members_one_user on circle_members (user_id);
