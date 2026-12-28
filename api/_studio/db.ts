import postgres from "postgres";
import { databaseUrl } from "./config.js";

/**
 * The exclusion constraint on studio_slots is what makes a double booking
 * impossible, even when two requests are accepted at the same moment.
 */
const SCHEMA = `
create extension if not exists btree_gist;
create table if not exists studio_bookings (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  lang text not null,
  name text not null,
  email text not null default '',
  phone text not null default '',
  people int,
  activity text not null default '',
  kind text not null,
  day text not null,
  start_hour int not null,
  hours int not null,
  repeat text not null default 'once',
  until text,
  price_cents int,
  status text not null,
  hold_until timestamptz,
  paid_at timestamptz,
  manual boolean not null default false,
  proposal jsonb,
  ip_hash text
);
create table if not exists studio_messages (
  id bigint generated always as identity primary key,
  booking_id uuid not null references studio_bookings(id) on delete cascade,
  author text not null check (author in ('client', 'club')),
  body text not null,
  created_at timestamptz not null default now()
);
create index if not exists studio_messages_booking on studio_messages (booking_id);
create table if not exists studio_slots (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references studio_bookings(id) on delete cascade,
  kind text not null check (kind in ('booked', 'proposed')),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  in_google boolean not null default false,
  constraint studio_slots_no_overlap exclude using gist (
    booking_id with <>, tstzrange(starts_at, ends_at) with &&
  )
);
create table if not exists studio_logins (
  token_hash text primary key,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);
alter table studio_bookings enable row level security;
alter table studio_messages enable row level security;
alter table studio_slots enable row level security;
alter table studio_logins enable row level security;
`;

let client: postgres.Sql | null = null;
let ready: Promise<unknown> | null = null;

/** Database client. Creates the tables the first time it is used. */
export const db = async (): Promise<postgres.Sql> => {
  client ??= postgres(databaseUrl(), {
    max: 1,
    prepare: false,
    idle_timeout: 20,
    connect_timeout: 10,
    onnotice: () => {},
  });
  const sql = client;
  ready ??= (async () => {
    const [{ exists }] =
      await sql`select to_regclass('studio_logins') is not null as exists`;
    if (!exists)
      await sql.begin(async (tx) => {
        await tx`select pg_advisory_xact_lock(74120)`;
        await tx.unsafe(SCHEMA);
      });
  })().catch((error) => {
    ready = null;
    throw error;
  });
  await ready;
  return sql;
};

/** Tests only: closes the connection. */
export const closeDb = async () => {
  await client?.end();
  client = null;
  ready = null;
};
