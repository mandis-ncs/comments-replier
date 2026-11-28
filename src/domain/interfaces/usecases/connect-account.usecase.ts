import type { IAccountSummary } from './list-accounts.usecase';

export interface IConnectAccountUseCaseRequest {
    shortLivedToken: string;
    ownerName?: string | undefined;
}

export interface IConnectAccountUseCase {
    execute(params: IConnectAccountUseCaseRequest): Promise<IAccountSummary>;
}
