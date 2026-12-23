import { expect, test } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const script = resolve("scripts/publish-release.sh");

test("manual release validates, dry-runs, and publishes only a verified tag", async () => {
  const dir = mkdtempSync(join(tmpdir(), "kloratech-release-test-"));
  const remote = join(dir, "remote.git"), repo = join(dir, "repo"), bin = join(dir, "bin"), calls = join(dir, "gh-calls");
  const git = (args: string[], cwd = repo) => execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  try {
    mkdirSync(repo); mkdirSync(bin);
    git(["init", "--bare", remote], dir);
    git(["init", "-b", "main"], repo);
    git(["config", "user.name", "Test"]); git(["config", "user.email", "test@example.com"]);
    writeFileSync(join(repo, "package.json"), JSON.stringify({ name: "test", version: "0.7.0" }));
    writeFileSync(join(repo, "package-lock.json"), JSON.stringify({ version: "0.7.0", packages: { "": { version: "0.7.0" } } }));
    git(["add", "."]); git(["commit", "-m", "test: release candidate"]);
    git(["remote", "add", "origin", remote]); git(["push", "-u", "origin", "main"]);
    const sha = git(["rev-parse", "HEAD"]);
    const gh = join(bin, "gh");
    writeFileSync(gh, "#!/bin/sh\nprintf '%s\\n' \"$@\" > \"$RELEASE_TEST_CALLS\"\n"); chmodSync(gh, 0o755);
    const env = { ...process.env, PATH: `${bin}:${process.env.PATH}`, RELEASE_TEST_CALLS: calls, RELEASE_VERSION: "0.7.0", RELEASE_REF: "refs/heads/main", RELEASE_SHA: sha, RELEASE_DRY_RUN: "true" };
    const run = (override: Record<string, string> = {}) => execFileSync("bash", [script], { cwd: repo, env: { ...env, ...override }, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });

    expect(run()).toContain("Dry run passed");
    expect(git(["tag", "--list"])).toBe("");
    expect(() => run({ RELEASE_VERSION: "0.8.0" })).toThrow();
    expect(() => run({ RELEASE_VERSION: "0.7.0;echo bad" })).toThrow();
    expect(() => run({ RELEASE_REF: "refs/heads/feature" })).toThrow();
    expect(() => run({ RELEASE_SHA: "0".repeat(40) })).toThrow();

    run({ RELEASE_DRY_RUN: "false" });
    expect(git(["rev-parse", "v0.7.0^{}"])).toBe(sha);
    expect(git(["ls-remote", "--tags", "origin"])).toContain("refs/tags/v0.7.0");
    const args = readFileSync(calls, "utf8");
    expect(args).toContain("--verify-tag");
    expect(args).toContain("--generate-notes");
    expect(() => run()).toThrow();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
