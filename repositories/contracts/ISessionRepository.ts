export interface SessionUser {
  uid: string;
  email: string;
  name: string;
}

export interface ISessionRepository {
  readFromToken(token: string | undefined): SessionUser | null;
  issueToken(user: SessionUser): string;
}
