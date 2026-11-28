import { createHash, timingSafeEqual } from 'node:crypto';

const digest = (value: string): Buffer => createHash('sha256').update(value).digest();

/** Constant-time string comparison, to avoid leaking secrets through response timing. */
export const safeCompare = (received: unknown, expected: string): boolean =>
    typeof received === 'string' && timingSafeEqual(digest(received), digest(expected));
