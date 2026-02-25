const STORAGE_KEY = "deskflow.activeOrgId";

let _orgId = null;
const listeners = new Set();

function emit() {
  for (const l of listeners) l();
}

function read() {
  try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
}
function write(v) {
  try {
    if (v) localStorage.setItem(STORAGE_KEY, v);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

_orgId = read();

export function getActiveOrgId() {
  return _orgId;
}

export function setActiveOrgId(orgId) {
  const next = (orgId ?? "").trim() || null;
  _orgId = next;
  write(next);
  emit();
}

export function clearActiveOrgId() {
  _orgId = null;
  write(null);
  emit();
}

export function subscribeActiveOrg(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
