### this is trip table data

```bash
create table trips(
id uuid  default gen_random_uuid() primary key,
customer_id text not null,
vehicle_id text,
start_date numeric,
end_date  numeric,
location text,
distance_km numeric,
passengers numeric.
tripCost numeric,
isCompleted boolean default false,
created_at timestamp default now()

constraint fk_owner
   foreign key(customer_id)
   references users(id)

)
```