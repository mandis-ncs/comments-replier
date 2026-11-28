export interface IRefreshTokensResult {
    refreshed: string[];
    failed: string[];
    /** Renewed, but Meta did not extend the expiration: the owner must log in again. */
    needsReconnect: string[];
}

export interface IRefreshTokensUseCase {
    execute(): Promise<IRefreshTokensResult>;
}
