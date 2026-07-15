import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE_NAME = "efshop_admin_session";

// Segredo local para assinar a sessão do admin. Em produção, defina
// ADMIN_SESSION_SECRET nas variáveis de ambiente da Vercel.
const SECRET = process.env.ADMIN_SESSION_SECRET || "efshop-dev-secret-change-me";

function sign(value) {
  return createHmac("sha256", SECRET).update(value).digest("hex");
}

export function createSessionToken() {
  return sign("efshop-admin-authenticated");
}

export function isValidSessionToken(token) {
  if (!token) return false;
  const expected = createSessionToken();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "efshop123";
}
