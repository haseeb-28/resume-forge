const STORAGE_KEY = "resume_forge_versions_v1";

export function loadVersions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveVersions(versions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(versions));
  } catch {
    // storage full or unavailable — fail silently, app still works in-session
  }
}
