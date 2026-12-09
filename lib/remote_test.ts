import { getRepoFromOrigin } from "./remote.ts";

const cases = [
  [
    "https://github.com/carlsberg/gh-releaser.git\r\n",
    "carlsberg",
    "gh-releaser",
  ],
  ["git@github.com:Carlsberg/Release.Tools.git", "Carlsberg", "Release.Tools"],
  ["https://github.com/carlsberg/gh-releaser", "carlsberg", "gh-releaser"],
  ["ssh://git@github.com:443/Team/Repo.git/", "Team", "Repo"],
  ["https://github.com/Team/Repo.git.git", "Team", "Repo.git"],
];

for (const [origin, expectedOwner, expectedRepo] of cases) {
  Deno.test(`extracts the owner and repository from ${origin.trim()}`, () => {
    const { owner, repo } = getRepoFromOrigin(origin);
    if (owner !== expectedOwner || repo !== expectedRepo) {
      throw new Error(
        `Expected ${expectedOwner}/${expectedRepo}, got ${owner}/${repo}`,
      );
    }
  });
}

for (
  const origin of [
    "",
    "https://github.com/owner",
    "https://github.com/owner/repo.git/issues",
    "https://github.com/owner/.git",
  ]
) {
  Deno.test(`rejects an invalid remote: ${JSON.stringify(origin)}`, () => {
    try {
      getRepoFromOrigin(origin);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Failed to get repo full name from git remote origin"
      ) {
        return;
      }
      throw error;
    }
    throw new Error("Expected an invalid remote to be rejected");
  });
}
