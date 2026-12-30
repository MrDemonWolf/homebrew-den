// A named version suffix takes precedence over the GitHub flag and 0.x default.
export function detectStability(version, options = {}) {
  let stability = "stable";

  if (options.isGitHubPrerelease) {
    stability = "pre-release";
  }

  if (String(version).startsWith("0.") && stability === "stable") {
    stability = "alpha";
  }

  if (/-(alpha|beta|rc|dev|canary|nightly|preview)/i.test(version)) {
    if (/alpha/i.test(version)) {
      stability = "alpha";
    } else if (/beta/i.test(version)) {
      stability = "beta";
    } else if (/rc/i.test(version)) {
      stability = "rc";
    } else {
      stability = "pre-release";
    }
  }

  return stability;
}
