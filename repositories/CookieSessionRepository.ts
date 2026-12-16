import { createSessionToken, verifySessionToken } from "@/lib/server-session";
import type { ISessionRepository, SessionUser } from "./contracts/ISessionRepository";

export class CookieSessionRepository implements ISessionRepository {
  readFromToken(token: string | undefined): SessionUser | null {
    const payload = verifySessionToken(token);
    if (!payload) return null;
    return {
      uid: payload.uid,
      email: payload.email,
      name: payload.name,
    };
  }

  issueToken(user: SessionUser): string {
    return createSessionToken(user);
  }
}

export const cookieSessionRepository = new CookieSessionRepository();
