import type { DatabaseConnection } from "./client.js"

export function runMigrations(db: DatabaseConnection) {
  db.exec(`
    create table if not exists pages (
      id text primary key,
      slug text not null unique,
      title text not null
    );

    create table if not exists sections (
      id text primary key,
      page_id text not null,
      type text not null,
      sort_order integer not null,
      payload_json text not null,
      foreign key (page_id) references pages(id) on delete cascade
    );

    create index if not exists idx_sections_page_order
      on sections(page_id, sort_order);

    create table if not exists leads (
      id text primary key,
      name text not null,
      email text not null,
      message text not null,
      source_slug text not null,
      created_at text not null
    );

    create index if not exists idx_leads_created_at
      on leads(created_at);
  `)
}
