const DEFAULT_TOKEN_LIFETIME_SECONDS = 60 * 60 * 24 * 60;

export const calculateTokenExpiration = (expiresInSeconds?: number): Date =>
    new Date(Date.now() + (expiresInSeconds ?? DEFAULT_TOKEN_LIFETIME_SECONDS) * 1000);
