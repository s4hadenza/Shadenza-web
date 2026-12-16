const RAW_API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || "https://shadenza-backend.onrender.com/api/v1"
)
  .trim()
  .replace(/\/+$/, "");

export const API_BASE_URL = RAW_API_BASE.endsWith("/api/v1")
  ? RAW_API_BASE
  : `${RAW_API_BASE}/api/v1`;

const SESSION_STORAGE_KEY = "shadenza_session";
const ACCESS_TOKEN_STORAGE_KEY = "shadenza_access_token";
const REFRESH_TOKEN_STORAGE_KEY = "shadenza_refresh_token";
const LEGACY_STORAGE_KEYS = ["shadenza_user"];
export const AUTH_CHANGE_EVENT = "shadenza:auth-change";

let memoryAccessToken = "";
let memoryRefreshToken = "";
let refreshInFlight = null;

export function getAccessToken() {
  if (memoryAccessToken) return memoryAccessToken;
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

export function setAccessToken(token) {
  memoryAccessToken = token || "";
  if (typeof window === "undefined") return;
  try {
    if (token) {
      window.localStorage.setItem(ACCESS_TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getRefreshToken() {
  if (memoryRefreshToken) return memoryRefreshToken;
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

export function setRefreshToken(token) {
  memoryRefreshToken = token || "";
  if (typeof window === "undefined") return;
  try {
    if (token) {
      window.localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function persistSessionResponse(data) {
  if (!data || typeof data !== "object") return;
  if (data.accessToken) {
    setAccessToken(data.accessToken);
  }
  if (data.refreshToken) {
    setRefreshToken(data.refreshToken);
  }
  if (data.user) {
    const safeSession = { ...data };
    delete safeSession.accessToken;
    delete safeSession.refreshToken;
    setCachedSession(safeSession);
  }
}

export class ApiClientError extends Error {
  constructor(message, { status = 500, errors = [], payload = null } = {}) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.errors = errors;
    this.payload = payload;
  }
}

export function extractApiErrorMessage(payload, fallback = "Something went wrong") {
  if (!payload || typeof payload !== "object") return fallback;
  if (Array.isArray(payload.errors) && payload.errors.length > 0) {
    const detailed = payload.errors
      .map((item) => item?.message)
      .filter(Boolean)
      .slice(0, 3)
      .join(" • ");
    if (detailed) return detailed;
  }
  return payload.message || fallback;
}

export function getCachedSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.user ? parsed : null;
  } catch {
    return null;
  }
}

export function setCachedSession(sessionData) {
  if (typeof window === "undefined") return;
  try {
    if (!sessionData || !sessionData.user) {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
      for (const key of LEGACY_STORAGE_KEYS) {
        window.localStorage.removeItem(key);
      }
    } else {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionData));
    }
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearCachedSession() {
  setAccessToken("");
  setRefreshToken("");
  setCachedSession(null);
}

const SKIP_REFRESH_PATHS = [
  "/auth/login",
  "/auth/refresh",
  "/auth/register",
  "/auth/verify-email",
  "/auth/resend-otp",
  "/auth/forgot-password",
  "/auth/verify-reset-otp",
  "/auth/reset-password",
  "/auth/google",
];

async function refreshSessionToken() {
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    try {
      const storedRefreshToken = getRefreshToken();
      const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(storedRefreshToken ? { refreshToken: storedRefreshToken } : {}),
      });
      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          clearCachedSession();
        }
        return false;
      }
      const payload = await response.json().catch(() => null);
      persistSessionResponse(payload?.data);
      return true;
    } catch {
      return false;
    } finally {
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

function buildUrl(path, query) {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL}${cleanPath}`);
  if (query && typeof query === "object") {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === "") continue;
      if (Array.isArray(value)) {
        for (const item of value) {
          if (item !== undefined && item !== null && item !== "") {
            url.searchParams.append(key, String(item));
          }
        }
      } else {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

export async function apiRequest(
  path,
  { method = "GET", body, query, headers = {}, retryOnAuth = true, _retried = false } = {}
) {
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  const requestHeaders = { ...headers };
  const token = getAccessToken();
  if (token && !requestHeaders.Authorization) {
    requestHeaders.Authorization = `Bearer ${token}`;
  }
  let requestBody;

  if (body !== undefined) {
    if (isFormData) {
      requestBody = body;
    } else {
      if (!requestHeaders["Content-Type"]) {
        requestHeaders["Content-Type"] = "application/json";
      }
      requestBody = typeof body === "string" ? body : JSON.stringify(body);
    }
  }

  let response;
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      credentials: "include",
      headers: requestHeaders,
      body: requestBody,
    });
  } catch {
    throw new ApiClientError(
      "Unable to reach SHADENZA servers. Please check your internet connection or try again in a moment.",
      { status: 0 }
    );
  }

  const isAuthPath = SKIP_REFRESH_PATHS.some((prefix) => path.startsWith(prefix));
  if (
    response.status === 401 &&
    retryOnAuth &&
    !_retried &&
    !isAuthPath &&
    (getCachedSession() || getRefreshToken())
  ) {
    const refreshed = await refreshSessionToken();
    if (refreshed) {
      return apiRequest(path, {
        method,
        body,
        query,
        headers,
        retryOnAuth: false,
        _retried: true,
      });
    }
  }

  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json().catch(() => null)
    : null;

  if (!response.ok || (payload && payload.success === false)) {
    const message = extractApiErrorMessage(
      payload,
      response.status === 401
        ? "Please sign in to continue."
        : `Request failed (${response.status})`
    );
    throw new ApiClientError(message, {
      status: payload?.statusCode || response.status,
      errors: Array.isArray(payload?.errors) ? payload.errors : [],
      payload,
    });
  }

  return payload;
}

// ---------- Data Normalization & Schema Helpers ----------

export function validatePasswordStrength(password) {
  if (!password || password.length < 8) {
    return "Password must be at least 8 characters.";
  }
  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password)) {
    return "Password must include at least one uppercase letter, one lowercase letter, and one number.";
  }
  return "";
}

export function normalizeWorkModeLabel(mode) {
  const normalized = String(mode || "").trim().toLowerCase();
  if (normalized === "onsite" || normalized === "on-site") return "On-site";
  if (normalized === "hybrid") return "Hybrid";
  return "Remote";
}

export function toBackendWorkMode(modeLabel) {
  const normalized = String(modeLabel || "").trim().toLowerCase();
  if (normalized === "on-site" || normalized === "onsite") return "onsite";
  if (normalized === "hybrid") return "hybrid";
  return "remote";
}

export function formatStipendLabel(stipend) {
  if (!stipend) return "Unpaid / Certificate";
  if (typeof stipend === "string") return stipend;
  const amount = Number(stipend.amount || 0);
  if (!stipend.isPaid || amount <= 0) {
    return "Unpaid / Certificate";
  }
  const currency = String(stipend.currency || "INR").toUpperCase();
  const symbol = currency === "INR" ? "₹" : currency === "USD" ? "$" : `${currency} `;
  return `${symbol}${amount.toLocaleString("en-IN")} / month`;
}

export function parseStipendInput(rawValue, paidPreference) {
  const text = String(rawValue || "").trim();
  const lower = text.toLowerCase();
  if (paidPreference === false || lower.includes("unpaid") || lower.includes("certificate")) {
    return { isPaid: false, amount: 0, currency: "INR" };
  }
  const numericMatch = text.replace(/,/g, "").match(/\d+/);
  const amount = numericMatch ? Number(numericMatch[0]) : 0;
  if (!Number.isFinite(amount) || amount <= 0) {
    return { isPaid: false, amount: 0, currency: "INR" };
  }
  let currency = "INR";
  if (text.includes("$") || lower.includes("usd")) currency = "USD";
  else if (lower.includes("eur") || text.includes("€")) currency = "EUR";
  return { isPaid: true, amount, currency };
}

export function parseDurationMonths(rawDuration) {
  if (typeof rawDuration === "number" && Number.isFinite(rawDuration)) {
    return Math.min(24, Math.max(1, Math.round(rawDuration)));
  }
  const match = String(rawDuration || "").match(/\d+/);
  const parsed = match ? Number(match[0]) : 3;
  return Math.min(24, Math.max(1, Number.isFinite(parsed) ? parsed : 3));
}

export function formatDeadlineLabel(isoDate) {
  if (!isoDate) return "Rolling";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return String(isoDate);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function toDateInputValue(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

export function defaultFutureDeadlineIso(daysAhead = 30) {
  const date = new Date(Date.now() + daysAhead * 24 * 60 * 60 * 1000);
  return date.toISOString();
}

export function normalizeInternship(doc) {
  if (!doc || typeof doc !== "object") return null;
  const id = String(doc.id || doc._id || "");
  const orgObj =
    doc.organization && typeof doc.organization === "object" ? doc.organization : null;
  const orgName =
    orgObj?.organizationName ||
    (typeof doc.organizationName === "string" ? doc.organizationName : "") ||
    (typeof doc.organization === "string" && !/^[0-9a-fA-F]{24}$/.test(doc.organization)
      ? doc.organization
      : "Verified Organization");

  const durationMonths = parseDurationMonths(doc.durationMonths || doc.duration);
  const stipendObj =
    doc.stipend && typeof doc.stipend === "object"
      ? doc.stipend
      : parseStipendInput(doc.stipend);

  const workModeRaw = toBackendWorkMode(doc.workMode || doc.mode);

  return {
    id,
    slug: doc.slug || "",
    title: doc.title || "Untitled Internship",
    organization: orgName,
    organizationObj: orgObj,
    verified: true,
    category: doc.category || "Engineering",
    mode: normalizeWorkModeLabel(workModeRaw),
    workMode: normalizeWorkModeLabel(workModeRaw),
    workModeRaw,
    location: doc.location || (workModeRaw === "remote" ? "Remote" : "India"),
    durationMonths,
    duration: `${durationMonths} Month${durationMonths === 1 ? "" : "s"}`,
    stipend: formatStipendLabel(doc.stipend),
    stipendObj,
    isPaid: Boolean(stipendObj.isPaid && stipendObj.amount > 0),
    openings: Number(doc.openings || 1),
    applicationDeadline: doc.applicationDeadline || null,
    deadline: formatDeadlineLabel(doc.applicationDeadline),
    startDate: "Immediate",
    commitment: "Full-time",
    description: doc.description || "",
    responsibilities: Array.isArray(doc.responsibilities) ? doc.responsibilities : [],
    requirements: Array.isArray(doc.requirements) ? doc.requirements : [],
    eligibility:
      Array.isArray(doc.requirements) && doc.requirements.length > 0
        ? doc.requirements.join(" • ")
        : "",
    perks: [],
    skills: Array.isArray(doc.skills) ? doc.skills : [],
    status: doc.status || "published",
    rejectionReason: doc.rejectionReason || null,
    createdAt: doc.createdAt || null,
    postedAt: doc.createdAt ? formatDeadlineLabel(doc.createdAt) : "Recently",
    posted: doc.createdAt ? formatDeadlineLabel(doc.createdAt) : "Recently",
  };
}

export function sanitizeListItems(rawList, maxItemLength = 500) {
  if (!Array.isArray(rawList)) return [];
  return rawList
    .map((item) => String(item || "").trim())
    .filter(Boolean)
    .map((item) => item.slice(0, maxItemLength))
    .slice(0, 30);
}

/**
 * Converts external PDF URLs (such as Cloudinary raw uploads) to an inline-embeddable
 * viewer URL so opening a preview modal does not trigger an automatic browser download.
 */
export function getEmbeddablePdfUrl(url) {
  const raw = String(url || "").trim();
  if (!raw) return "";
  if (raw.startsWith("blob:") || raw.startsWith("data:")) return raw;
  if (/^https?:\/\//i.test(raw)) {
    return `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(raw)}`;
  }
  return raw;
}

// ---------- Endpoint Modules ----------

export const authApi = {
  registerStudent: (body) =>
    apiRequest("/auth/register/student", { method: "POST", body }),
  registerOrganization: (body) =>
    apiRequest("/auth/register/organization", { method: "POST", body }),
  verifyEmail: (body) =>
    apiRequest("/auth/verify-email", { method: "POST", body }),
  resendOtp: (body) =>
    apiRequest("/auth/resend-otp", { method: "POST", body }),
  login: async (body) => {
    const res = await apiRequest("/auth/login", { method: "POST", body });
    persistSessionResponse(res?.data);
    return res;
  },
  googleLogin: async (body) => {
    const res = await apiRequest("/auth/google", { method: "POST", body });
    persistSessionResponse(res?.data);
    return res;
  },
  refresh: () => refreshSessionToken(),
  logout: async () => {
    const storedRefreshToken = getRefreshToken();
    try {
      await apiRequest("/auth/logout", {
        method: "POST",
        body: storedRefreshToken ? { refreshToken: storedRefreshToken } : {},
        retryOnAuth: false,
      });
    } finally {
      clearCachedSession();
    }
  },
  me: async () => {
    const res = await apiRequest("/auth/me", { method: "GET" });
    persistSessionResponse(res?.data);
    return res;
  },
  forgotPassword: (body) =>
    apiRequest("/auth/forgot-password", { method: "POST", body }),
  verifyResetOtp: (body) =>
    apiRequest("/auth/verify-reset-otp", { method: "POST", body }),
  resetPassword: (body) =>
    apiRequest("/auth/reset-password", { method: "POST", body }),
  changePassword: (body) =>
    apiRequest("/auth/change-password", { method: "POST", body }),
};

export const studentApi = {
  getProfile: () => apiRequest("/students/profile", { method: "GET" }),
  updateProfile: (body) => apiRequest("/students/profile", { method: "PATCH", body }),
  uploadResume: (file) => {
    const formData = new FormData();
    formData.append("resume", file);
    return apiRequest("/students/profile/resume", {
      method: "POST",
      body: formData,
    });
  },
};

export const organizationApi = {
  getProfile: () => apiRequest("/organizations/profile", { method: "GET" }),
  updateProfile: (body) => apiRequest("/organizations/profile", { method: "PATCH", body }),
  uploadVerificationDoc: (file) => {
    const formData = new FormData();
    formData.append("document", file);
    return apiRequest("/organizations/profile/verification-doc", {
      method: "POST",
      body: formData,
    });
  },
  uploadLogo: (file) => {
    const formData = new FormData();
    formData.append("logo", file);
    return apiRequest("/organizations/profile/logo", {
      method: "POST",
      body: formData,
    });
  },
  getPublicById: (id) => apiRequest(`/organizations/${id}`, { method: "GET" }),
};

export const internshipApi = {
  listPublic: (query = {}) => apiRequest("/internships", { method: "GET", query }),
  getPublicById: (id) => apiRequest(`/internships/${id}`, { method: "GET" }),
  listMine: (query = {}) =>
    apiRequest("/internships/organization/mine", { method: "GET", query }),
  getMyById: (id) =>
    apiRequest(`/internships/organization/my/${id}`, { method: "GET" }),
  create: (body) => apiRequest("/internships", { method: "POST", body }),
  updateMy: (id, body) =>
    apiRequest(`/internships/organization/my/${id}`, { method: "PATCH", body }),
  updateMyStatus: (id, status) =>
    apiRequest(`/internships/organization/my/${id}/status`, {
      method: "PATCH",
      body: { status },
    }),
  listSaved: (query = {}) =>
    apiRequest("/internships/saved/my", { method: "GET", query }),
  save: (id) => apiRequest(`/internships/${id}/save`, { method: "POST", body: {} }),
  unsave: (id) => apiRequest(`/internships/${id}/save`, { method: "DELETE" }),
};

export const applicationApi = {
  submit: (body) => apiRequest("/applications", { method: "POST", body }),
  listMy: (query = {}) => apiRequest("/applications/my", { method: "GET", query }),
  listForOrganization: (query = {}) =>
    apiRequest("/applications/organization", { method: "GET", query }),
  updateStatusForOrganization: (id, status) =>
    apiRequest(`/applications/organization/${id}/status`, {
      method: "PATCH",
      body: { status },
    }),
};

export const reportApi = {
  create: (body) => apiRequest("/reports", { method: "POST", body }),
};

export const notificationApi = {
  list: (query = {}) => apiRequest("/notifications", { method: "GET", query }),
  unreadCount: () => apiRequest("/notifications/unread-count", { method: "GET" }),
  markAsRead: (id) => apiRequest(`/notifications/${id}/read`, { method: "PATCH", body: {} }),
  markAllAsRead: () => apiRequest("/notifications/read-all", { method: "PATCH", body: {} }),
};

export const contactApi = {
  submit: (body) => apiRequest("/contact", { method: "POST", body }),
};
