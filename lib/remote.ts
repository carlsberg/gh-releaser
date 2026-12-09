export function getRepoFromOrigin(origin: string) {
  // A URL uses a slash after the host. A scp-style SSH remote uses a colon.
  const match = origin.trim().match(
    /^(?:(?:https?|ssh|git):\/\/[^/\s]+\/|(?:[^@/:\s]+@)?[^@/:\s]+:)([a-z0-9_-]+)\/([a-z0-9_.-]+)\/?$/i,
  );
  const owner = match?.[1];
  const repo = match?.[2].replace(/\.git$/, "");

  if (!owner || !repo || repo === "." || repo === "..") {
    throw new Error("Failed to get repo full name from git remote origin");
  }

  return { owner, repo };
}
