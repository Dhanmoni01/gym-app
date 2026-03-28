interface JwtPayload {
  sub: string;
  email: string;
  role: string;
  gymId: string;
  iat: number;
  exp: number;
}

/**
 * Decodes a JWT token without verifying signature (client-side only).
 * Signature verification must always happen on the server.
 */
export function decodeToken(token: string): JwtPayload | null {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(base64));
    return payload as JwtPayload;
  } catch {
    return null;
  }
}

/** Returns true if the token is expired (with optional buffer in seconds). */
export function isTokenExpired(token: string, bufferSeconds = 30): boolean {
  const payload = decodeToken(token);
  if (!payload) return true;
  return Date.now() / 1000 > payload.exp - bufferSeconds;
}

/** Returns the time in milliseconds until the token expires. */
export function getTokenTtl(token: string): number {
  const payload = decodeToken(token);
  if (!payload) return 0;
  return Math.max(0, payload.exp * 1000 - Date.now());
}
