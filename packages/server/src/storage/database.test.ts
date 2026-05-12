import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { getDataDir, openDraftwiseDatabase } from "./database.js";

const tempDirs: string[] = [];

function makeTempDir() {
  const dir = mkdtempSync(path.join(tmpdir(), "draftwise-test-"));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  for (const dir of tempDirs.splice(0)) {
    rmSync(dir, { force: true, recursive: true });
  }
  delete process.env.DRAFTWISE_DATA_DIR;
});

describe("local database foundation", () => {
  it("uses DRAFTWISE_DATA_DIR when provided", () => {
    const dir = makeTempDir();
    process.env.DRAFTWISE_DATA_DIR = dir;

    expect(getDataDir()).toBe(dir);
  });

  it("creates the local SQLite schema and persists application rows", () => {
    const dir = makeTempDir();
    const db = openDraftwiseDatabase({ dataDir: dir });

    db.prepare(
      "insert into profiles (id, name, data_json, created_at, updated_at) values (?, ?, ?, ?, ?)"
    ).run("profile-1", "Ada Lovelace", JSON.stringify({ name: "Ada Lovelace" }), "now", "now");

    const row = db.prepare("select name from profiles where id = ?").get("profile-1");
    db.close();

    const reopened = openDraftwiseDatabase({ dataDir: dir });
    const persisted = reopened.prepare("select name from profiles where id = ?").get("profile-1");
    reopened.close();

    expect(row).toEqual({ name: "Ada Lovelace" });
    expect(persisted).toEqual({ name: "Ada Lovelace" });
  });

  it("does not create columns that store model provider API keys", () => {
    const db = openDraftwiseDatabase({ dataDir: makeTempDir() });
    const tables = db
      .prepare("select name from sqlite_master where type = 'table' order by name")
      .all() as Array<{ name: string }>;
    const columns = tables.flatMap((table) =>
      (db.prepare(`pragma table_info(${table.name})`).all() as Array<{ name: string }>).map(
        (column) => column.name.toLowerCase()
      )
    );
    db.close();

    expect(columns).not.toContain("api_key");
    expect(columns).not.toContain("apikey");
  });
});
