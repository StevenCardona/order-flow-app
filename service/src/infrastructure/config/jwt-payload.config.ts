/**
 * Claims embedded in the JWT access token and attached to `req.user` after authentication.
 *
 * - `sub` — user id (subject)
 * - `email` — user email
 * - `username` — login username
 * - `role` — role name used by authorize middleware
 */
export type JwtPayload = {
  sub: string;
  email: string;
  username: string;
  role: string;
};
