insert into public.studios (id, name, contact_number, city, state, upi_id, plan_tier)
values ('00000000-0000-0000-0000-000000000001', 'Studio Set Go Demo', '9876543210', 'Hyderabad', 'Telangana', 'studiosetgo@upi', 'lite')
on conflict do nothing;
