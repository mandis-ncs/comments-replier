export const INJECTION_TOKENS = {
    metaGateway: 'IMetaGateway',
    accountRepository: 'IAccountRepository',
    ruleRepository: 'IRuleRepository',
    processedCommentRepository: 'IProcessedCommentRepository',
    connectAccountUseCase: 'IConnectAccountUseCase',
    listAccountsUseCase: 'IListAccountsUseCase',
    listPostsUseCase: 'IListPostsUseCase',
    manageRulesUseCase: 'IManageRulesUseCase',
    processCommentUseCase: 'IProcessCommentUseCase',
    refreshTokensUseCase: 'IRefreshTokensUseCase',
} as const;
