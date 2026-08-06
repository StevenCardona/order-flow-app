export type UserSessionStartedPayload = {
  userId: string;
  username: string;
  fullName: string;
  role: string;
  sessionStartedAt: string;
};

export type UserSessionEndedPayload = {
  userId: string;
  username: string;
  fullName: string;
  role: string;
  sessionEndedAt: string;
};
