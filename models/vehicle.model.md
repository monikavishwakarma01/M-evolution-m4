### this is vehicle table data

````bash
create table vehicle(
  id uuid default gen_random_uuid() primary key,
  name text not null,
  registration_number unique not null,
  isAvailable boolean default true,
  driver_id text default null,
  rate_per_km numeric,
  owner_id text ,
  created_at timestamp default now()

  constraint fk_owner
   foreign key(owner_id)
   references users(id)

  
)
```