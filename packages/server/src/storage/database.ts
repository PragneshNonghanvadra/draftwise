import Database, { type Database as SqliteDatabase } from "better-sqlite3";
import { mkdirSync } from "node:fs";
import path from "node:path";

export type DraftwiseDatabase = SqliteDatabase;

export type OpenDatabaseOptions = {
  dataDir?: string;
  filename?: string;
};

const defaultDatabaseFilename = "draftwise.sqlite";

export function getDataDir() {
  return process.env.DRAFTWISE_DATA_DIR
    ? path.resolve(process.env.DRAFTWISE_DATA_DIR)
    : path.resolve(process.cwd(), ".draftwise-data");
}

export function openDraftwiseDatabase(options: OpenDatabaseOptions = {}): DraftwiseDatabase {
  const dataDir = path.resolve(options.dataDir ?? getDataDir());
  mkdirSync(dataDir, { recursive: true });

  const db = new Database(path.join(dataDir, options.filename ?? defaultDatabaseFilename));
  db.pragma("foreign_keys = ON");
  migrate(db);

  return db;
}

function migrate(db: DraftwiseDatabase) {
  db.transaction(() => {
    db.exec(`
      create table if not exists migrations (
        id integer primary key,
        name text not null unique,
        applied_at text not null
      );

      create table if not exists profiles (
        id text primary key,
        name text not null,
        data_json text not null,
        created_at text not null,
        updated_at text not null
      );

      create table if not exists applications (
        id text primary key,
        profile_id text not null references profiles(id) on delete cascade,
        job_description text not null,
        options_json text not null,
        analysis_json text,
        created_at text not null,
        updated_at text not null
      );

      create table if not exists generated_documents (
        id text primary key,
        application_id text not null references applications(id) on delete cascade,
        kind text not null,
        draft_json text not null,
        edited_json text,
        grounding_json text not null,
        ats_json text not null,
        created_at text not null,
        updated_at text not null
      );
    `);

    db.prepare("insert or ignore into migrations (id, name, applied_at) values (?, ?, ?)").run(
      1,
      "initial_local_storage",
      new Date().toISOString()
    );
  })();
}
