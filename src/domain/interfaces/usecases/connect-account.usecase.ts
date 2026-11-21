export interface IConnectAccountUseCaseRequest {
    shortLivedToken: string;
    ownerName?: string;
}

export interface IConnectAccountUseCase {
    execute(params: IConnectAccountUseCaseRequest): Promise<void>;
}