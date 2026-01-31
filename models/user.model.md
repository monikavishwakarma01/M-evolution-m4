
### this is users table data

```bash
create table users(
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email unique not null,
  password text not null,
  role text not null,
  created_at timestamp default now()
)
```