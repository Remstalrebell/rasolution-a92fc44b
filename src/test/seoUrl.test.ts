import { describe, expect, it } from "vitest";
import { getCanonicalUrl } from "@/lib/seoUrl";
import { getRouteMeta } from "@/hooks/useRouteMeta";

describe("Canonical trailing-slash convention", () => {
  it("keeps the homepage at the root", () => {
    expect(getCanonicalUrl("/")).toBe("https://rasolution.io/");
  });
  it("gives subpages exactly one trailing slash", () => {
    for (const path of ["/ratgeber", "/ratgeber/", "/ratgeber///"]) {
      expect(getCanonicalUrl(path)).toBe("https://rasolution.io/ratgeber/");
    }
  });
  it("resolves public and article metadata with or without a slash", () => {
    for (const path of ["/mobilitaetsmanagement", "/ratgeber/fuhrparkmanagement-kosten-senken-tco"]) {
      expect(getRouteMeta(`${path}/`)).toEqual(getRouteMeta(path));
      expect(getRouteMeta(`${path}/`).noindex).not.toBe(true);
    }
  });
});