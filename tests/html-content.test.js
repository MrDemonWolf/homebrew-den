import { describe, it, expect, beforeAll } from "vitest";
import { loadHTML, expectFileExists, bundledAssets, listFormulae, listCasks, BASE } from "./helpers.js";

const formulae = listFormulae();

const casks = listCasks();

it.each([
  ["formulae/iconwolf", "Requires macOS on Apple Silicon."],
  ["casks/wolfwave", "Requires macOS Tahoe or later."],
])("shows %s requirements before the install command", (path, expected) => {
  const doc = loadHTML(`${path}/index.html`);
  const section = doc.querySelector("#install-section");

  expect(section.querySelector("#install-requirements").textContent).toBe(expected);
  expect(section.querySelector("#install-requirements ~ * #install-command")).toBeTruthy();
});

describe("Index page", () => {
  let doc;
  beforeAll(() => {
    doc = loadHTML("index.html");
  });

  it("title contains 'Homebrew Den'", () => {
    expect(doc.querySelector("title").textContent).toContain("Homebrew Den");
  });

  it("targets the same package for installation and upgrade", () => {
    const commands = Array.from(doc.querySelectorAll("code"), (el) => el.textContent);
    const example = formulae[0]?.name || (casks.length ? `--cask ${casks[0].name}` : null);

    if (example) {
      expect(commands).toContain(`brew install ${example}`);
      expect(commands).toContain(`brew upgrade ${example}`);
    }

    expect(commands).not.toContain("brew update && brew upgrade");
  });

  it("has meta description", () => {
    expect(doc.querySelector('meta[name="description"]').getAttribute("content")).toBeTruthy();
  });

  it("references a bundled stylesheet", () => {
    const links = Array.from(doc.querySelectorAll('link[rel="stylesheet"]'), (el) => el.getAttribute("href"));
    expect(links.some((h) => /\/_astro\/.*\.css$/.test(h))).toBe(true);
  });

  it("references favicon.svg", () => {
    expect(doc.querySelector('link[rel="icon"]').getAttribute("href")).toBe(`${BASE}/favicon.svg`);
  });

  it("has nav element", () => {
    expect(doc.querySelectorAll("nav").length).toBeGreaterThanOrEqual(1);
  });

  it("has formulae and casks sections", () => {
    expect(doc.querySelectorAll("#formulae-section").length).toBe(1);
    expect(doc.querySelectorAll("#casks-section").length).toBe(1);
  });

  it("has search overlay and theme toggle", () => {
    expect(doc.querySelectorAll("#search-overlay").length).toBe(1);
    expect(doc.querySelectorAll("#theme-toggle").length).toBe(1);
  });

  it("hero section has tap command", () => {
    expect(doc.querySelector("#tap-command").textContent).toBe("brew tap mrdemonwolf/den");
  });

  it("footer has MIT license and copyright", () => {
    const footer = doc.querySelector("footer").textContent;
    expect(footer).toContain("MIT");
    expect(footer).toContain("2026");
    expect(footer).toContain("MrDemonWolf");
  });

  it("embeds the search index as JSON", () => {
    expect(doc.querySelector("#package-data").getAttribute("type")).toBe("application/json");
    expect(doc.querySelectorAll("#package-data").length).toBe(1);
  });
});

describe("Search dialog accessibility", () => {
  let doc;
  beforeAll(() => {
    doc = loadHTML("index.html");
  });

  it("input has combobox semantics", () => {
    const input = doc.querySelector("#search-input");
    expect(input.getAttribute("role")).toBe("combobox");
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect(input.getAttribute("aria-controls")).toBe("search-results");
  });

  it("results container is a listbox", () => {
    expect(doc.querySelector("#search-results").getAttribute("role")).toBe("listbox");
  });

  it("has a labelled close button", () => {
    const btn = doc.querySelector("#search-close");
    expect(doc.querySelectorAll("#search-close").length).toBe(1);
    expect(btn.getAttribute("aria-label")).toBeTruthy();
  });

  it("has a live-region status announcer", () => {
    const status = doc.querySelector("#search-status");
    expect(doc.querySelectorAll("#search-status").length).toBe(1);
    expect(status.getAttribute("aria-live")).toBe("polite");
  });
});

describe.each(formulae)("Formula page ($name)", (f) => {
  let doc;
  beforeAll(() => {
    doc = loadHTML(`formulae/${f.name}/index.html`);
  });

  it("title contains the name and 'Homebrew Den'", () => {
    const title = doc.querySelector("title").textContent;
    expect(title).toContain(f.name);
    expect(title).toContain("Homebrew Den");
  });

  it("references bundled CSS and the base-prefixed favicon", () => {
    const links = Array.from(doc.querySelectorAll('link[rel="stylesheet"]'), (el) => el.getAttribute("href"));
    expect(links.some((h) => /\/_astro\/.*\.css$/.test(h))).toBe(true);
    expect(doc.querySelector('link[rel="icon"]').getAttribute("href")).toBe(`${BASE}/favicon.svg`);
  });

  it("breadcrumb shows the name and links to the formulae section", () => {
    expect(doc.querySelector("#breadcrumb-name").textContent).toBe(f.name);
    expect(doc.querySelectorAll(`a[href="${BASE}/#formulae-section"]`).length).toBeGreaterThanOrEqual(1);
  });

  it("server-renders essential content (works without JS)", () => {
    expect(doc.querySelector("#detail-name").textContent).toBe(f.name);
    expect(doc.querySelector("#install-command").textContent).toBe(`brew install ${f.name}`);
    expect(doc.querySelector("#detail-desc").textContent).toContain(f.desc);
  });

  it("has install, details, caveats, versions sections", () => {
    ["#install-section", "#details-section", "#caveats-section", "#versions-section"].forEach(
      (id) => expect(doc.querySelectorAll(id).length).toBe(1),
    );
  });

  it("has desktop sidebar and mobile strip", () => {
    expect(doc.querySelectorAll("aside nav").length).toBeGreaterThanOrEqual(1);
    expect(doc.querySelectorAll("#sidebar-mobile").length).toBe(1);
  });

  it("embeds the search index as JSON", () => {
    expect(doc.querySelectorAll("#package-data").length).toBe(1);
  });
});

describe.each(casks)("Cask page ($name)", (c) => {
  let doc;
  beforeAll(() => {
    doc = loadHTML(`casks/${c.name}/index.html`);
  });

  it("title contains the name and 'Homebrew Den'", () => {
    const title = doc.querySelector("title").textContent;
    expect(title).toContain(c.name);
    expect(title).toContain("Homebrew Den");
  });

  it("references bundled CSS", () => {
    const links = Array.from(doc.querySelectorAll('link[rel="stylesheet"]'), (el) => el.getAttribute("href"));
    expect(links.some((h) => /\/_astro\/.*\.css$/.test(h))).toBe(true);
  });

  it("breadcrumb shows the name and links to the casks section", () => {
    expect(doc.querySelector("#breadcrumb-name").textContent).toBe(c.name);
    expect(doc.querySelectorAll(`a[href="${BASE}/#casks-section"]`).length).toBeGreaterThanOrEqual(1);
  });

  it("server-renders essential content (works without JS)", () => {
    expect(doc.querySelector("#detail-name").textContent).toBe(c.name);
    expect(doc.querySelector("#install-command").textContent).toBe(`brew install --cask ${c.name}`);
  });

  it("has install and details sections", () => {
    expect(doc.querySelectorAll("#install-section").length).toBe(1);
    expect(doc.querySelectorAll("#details-section").length).toBe(1);
  });
});

describe("Cross-page: static assets exist on disk", () => {
  it("bundled CSS + JS and favicon exist", () => {
    expect(bundledAssets(".css").length).toBeGreaterThan(0);
    expect(bundledAssets(".js").length).toBeGreaterThan(0);
    expectFileExists("favicon.svg");
  });
});
