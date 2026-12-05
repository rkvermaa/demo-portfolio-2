-- Seeds one project. Safe to run twice: the fixed id makes the second insert a no-op.
-- The title and description are also checked by tests/projects.test.ts: keep them in step.
insert into projects (id, title, description)
values (
  '6f1c2a4e-8b3d-4e5f-9a1b-2c3d4e5f6a7b',
  'Portfolio Website',
  'The first project seeded into the database to prove the data path.'
)
on conflict (id) do nothing;
