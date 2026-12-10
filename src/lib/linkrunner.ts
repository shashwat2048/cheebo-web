/**
 * Linkrunner web attribution (lr.js), ported from the Biffle site.
 * Calls made before lr.js loads are queued on window.lr._q and replayed by the script.
 */

type LinkrunnerClient = {
  _q: unknown[];
  track: (...args: unknown[]) => void;
  identify: (userId: string) => void;
};

declare global {
  interface Window {
    lr?: LinkrunnerClient;
  }
}

/** lr.js keeps the identified user here. */
const storedUserKey = "lr_uid";
/** Login finishes with a full page load, so its calls wait here for the next page. */
const pendingKey = "cheebo_linkrunner_pending";

type SignupTraits = { name?: string; email?: string; phone?: string };
type Pending = { userId: string; signup?: SignupTraits };

function client(): LinkrunnerClient | null {
  if (typeof window === "undefined") return null;
  const existing = window.lr;
  if (existing && typeof existing.track === "function" && typeof existing.identify === "function") {
    return existing;
  }
  const queue = Array.isArray(existing?._q) ? existing._q : [];
  const stub: LinkrunnerClient = {
    _q: queue,
    track: (...args) => void queue.push(args),
    identify: (userId) => void queue.push(["__identify", userId]),
  };
  window.lr = stub;
  return stub;
}

function asRecord(value: unknown) {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

function asText(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (typeof value === "string" && value.trim()) return value.trim();
  return undefined;
}

/** The user-details payload may be the user itself or wrap it in data, user or result. */
function userRecords(user: unknown) {
  const record = asRecord(user);
  if (!record) return [];
  return [record, asRecord(record.data), asRecord(record.user), asRecord(record.result)]
    .filter((source): source is Record<string, unknown> => source !== null);
}

function readUserId(user: unknown) {
  for (const source of userRecords(user)) {
    const id = asText(source.id) ?? asText(source.user_id) ?? asText(source.pk);
    if (id) return id;
  }
  return null;
}

function readPhone(record: Record<string, unknown>) {
  const direct = asText(record.phone) ?? asText(record.mobile);
  if (direct) return direct;
  const number = asText(record.phone_number);
  if (!number) return undefined;
  const code = asText(record.country_code);
  if (!code || number.startsWith("+")) return number;
  const prefix = code.startsWith("+") ? code : `+${code}`;
  return number.startsWith(prefix) || number.startsWith(code) ? number : `${prefix}${number}`;
}

function readSignupTraits(record: Record<string, unknown>): SignupTraits {
  const name = asText(record.name) ?? asText(record.full_name) ??
    [asText(record.first_name), asText(record.last_name)].filter(Boolean).join(" ");
  const email = asText(record.email) ?? asText(record.email_address);
  const phone = readPhone(record);
  return { ...(name && { name }), ...(email && { email }), ...(phone && { phone }) };
}

/** A new account, or a profile with no user type yet — the same rule as the Biffle login screen. */
function isSignup(record: Record<string, unknown>) {
  if (record.is_new_user === true || record.is_new_user === 1 || record.is_new_user === "true") return true;
  const userType = record.user_type;
  return userType == null || (typeof userType === "string" && userType.trim() === "");
}

/** Record the signed-in user so the next page identifies them (and tracks a signup when new). */
export function queueLinkrunnerLogin(userDetails: unknown) {
  const userId = readUserId(userDetails);
  if (!userId) return;
  const record = userRecords(userDetails)[0];
  const pending: Pending = { userId, ...(isSignup(record) && { signup: readSignupTraits(record) }) };
  try {
    sessionStorage.setItem(pendingKey, JSON.stringify(pending));
  } catch {
    // Storage can be blocked; attribution is best effort.
  }
}

export function flushLinkrunnerLogin() {
  let pending: Pending | null = null;
  try {
    const saved = sessionStorage.getItem(pendingKey);
    sessionStorage.removeItem(pendingKey);
    pending = saved ? JSON.parse(saved) : null;
  } catch {
    return;
  }
  if (!pending || typeof pending.userId !== "string" || !pending.userId) return;
  const lr = client();
  lr?.identify(pending.userId);
  if (pending.signup) lr?.track("signup", pending.signup);
}

export function clearLinkrunnerUser() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(storedUserKey);
    sessionStorage.removeItem(pendingKey);
  } catch {
    // A blocked storage access should not break logout.
  }
  const queue = window.lr?._q;
  if (!Array.isArray(queue) || !window.lr) return;
  window.lr._q = queue.filter((entry) => !Array.isArray(entry) || (entry[0] !== "__identify" && entry[0] !== "signup"));
}
