import { sanitizeText, validateEmail } from "@/lib/security";
import type { ISessionRepository, SessionUser } from "@/repositories/contracts/ISessionRepository";
import { cookieSessionRepository } from "@/repositories/CookieSessionRepository";

export interface CreateSessionInput {
  uid?: unknown;
  email?: unknown;
  name?: unknown;
  rememberMe?: boolean;
}

export type CreateSessionResult =
  | { ok: true; token: string; user: SessionUser; maxAge?: number }
  | { ok: false; error: string; status: number };

const SEVEN_DAYS_SECONDS = 60 * 60 * 24 * 7;

export class AuthSessionService {
  constructor(private readonly sessionRepo: ISessionRepository = cookieSessionRepository) {}

  getAuthenticatedUser(token: string | undefined): SessionUser | null {
    return this.sessionRepo.readFromToken(token);
  }

  createSession(input: CreateSessionInput): CreateSessionResult {
    const email = sanitizeText(String(input.email ?? ""), 254).toLowerCase();
    const name = sanitizeText(String(input.name ?? "Student"), 120) || "Student";
    const uid = sanitizeText(String(input.uid ?? ""), 80) || `usr-${Date.now()}`;

    if (!validateEmail(email)) {
      return { ok: false, error: "Invalid email address.", status: 400 };
    }

    const user: SessionUser = { uid, email, name };
    const token = this.sessionRepo.issueToken(user);

    return {
      ok: true,
      token,
      user,
      ...(input.rememberMe !== false ? { maxAge: SEVEN_DAYS_SECONDS } : {}),
    };
  }
}

export const authSessionService = new AuthSessionService();
