import { expect, it, vi } from "vitest";
import { resolveReleases } from "../src/lib/releases.mjs";

it("reports malformed release data instead of treating it as an empty history", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubGlobal("fetch", async () => Response.json({}));

  try {
    await resolveReleases("example/tool", "1.0", { offline: false, strict: false, token: "" });
    expect(log).toHaveBeenCalledWith(expect.stringContaining("Expected a GitHub release list"));
  } finally {
    vi.unstubAllGlobals();
    log.mockRestore();
  }
});

it("shares pending and completed requests across package versions", async () => {
  const fetch = vi.fn(async () => Response.json([{ tag_name: "v2.0", prerelease: true }]));
  vi.stubGlobal("fetch", fetch);
  const options = { offline: false, strict: true, token: "" };

  try {
    const [first, second] = await Promise.all([
      resolveReleases("example/shared", "1.0", options),
      resolveReleases("Example/Shared", "2.0", options),
    ]);

    expect(first.isPrerelease).toBe(false);
    expect(second.isPrerelease).toBe(true);
    expect(first.versions).toEqual(second.versions);
    expect(await resolveReleases("example/shared", "2.0", options)).toEqual(second);
    expect(fetch).toHaveBeenCalledTimes(1);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("makes a new request after a shared request fails", async () => {
  const fetch = vi.fn()
    .mockImplementationOnce(async () => Response.json({}))
    .mockImplementationOnce(async () => Response.json([{ tag_name: "v2.0" }]));
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubGlobal("fetch", fetch);
  const options = { offline: false, strict: false, token: "" };

  try {
    const resolve = () => resolveReleases("example/retry", "2.0", options);
    const failures = await Promise.all([resolve(), resolve()]);

    expect(failures.every(({ versions }) => versions.length === 0)).toBe(true);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect((await resolve()).versions).toHaveLength(1);
    expect(fetch).toHaveBeenCalledTimes(2);
  } finally {
    vi.unstubAllGlobals();
    log.mockRestore();
  }
});
