import { execSync } from "node:child_process";

function resolveGitSha() {
  if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA;
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA;
  try {
    return execSync("git rev-parse HEAD").toString().trim();
  } catch {
    return "";
  }
}

function resolveRepoUrl() {
  if (process.env.VERCEL_GIT_REPO_OWNER && process.env.VERCEL_GIT_REPO_SLUG) {
    return `https://github.com/${process.env.VERCEL_GIT_REPO_OWNER}/${process.env.VERCEL_GIT_REPO_SLUG}`;
  }
  try {
    const remote = execSync("git config --get remote.origin.url").toString().trim();
    const match = remote.match(/github\.com[:/](.+?)(?:\.git)?$/);
    if (match) return `https://github.com/${match[1]}`;
  } catch {
    // ignore
  }
  return "";
}

const sha = resolveGitSha();
const repoUrl = resolveRepoUrl();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  env: {
    NEXT_PUBLIC_GIT_SHA: sha,
    NEXT_PUBLIC_GIT_SHA_SHORT: sha ? sha.slice(0, 7) : "",
    NEXT_PUBLIC_GIT_REPO_URL: repoUrl,
  },
};

export default nextConfig;
