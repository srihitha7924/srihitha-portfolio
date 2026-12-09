import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchGithubActivity, summarizeRepositories } from "@/lib/github-activity";

afterEach(() => vi.unstubAllGlobals());

describe("GitHub activity", () => {
  it("summarizes original repositories without counting forked copies", () => {
    const summary = summarizeRepositories([
      { fork: false, stargazers_count: 2, forks_count: 1, language: "Python" },
      { fork: false, stargazers_count: 3, forks_count: 0, language: "Python" },
      { fork: false, stargazers_count: 0, forks_count: 2, language: "HTML" },
      { fork: true, stargazers_count: 100, forks_count: 20, language: "Java" },
    ]);
    expect(summary).toEqual({ stars: 5, forks: 3, languages: [["Python", 2], ["HTML", 1]], languageTotal: 3 });
  });

  it("returns no display data instead of an error when GitHub is unavailable", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Unavailable", { status: 503 })));
    expect(await fetchGithubActivity("srihitha7924")).toBeNull();
  });

  it("handles a network failure without rejecting", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network unavailable")));
    expect(await fetchGithubActivity("srihitha7924")).toBeNull();
  });

  it("keeps profile counts when repository details cannot load", async () => {
    vi.stubGlobal("fetch", vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ public_repos: 6, followers: 0 })))
      .mockResolvedValueOnce(new Response("Rate limited", { status: 403 })));
    expect(await fetchGithubActivity("srihitha7924")).toEqual({ profile: { public_repos: 6, followers: 0 }, summary: null });
  });
});