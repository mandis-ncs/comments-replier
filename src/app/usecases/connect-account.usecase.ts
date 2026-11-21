import { Inject, Injectable } from "@nestjs/common";
import { IConnectAccountUseCase, IConnectAccountUseCaseRequest } from "../../domain/interfaces/usecases/connect-account.usecase";
import { IMetaGateway } from "../../domain/interfaces/services/meta.service";
import { IAccountRepository } from "../../domain/interfaces/repositories/account.repository";

@Injectable()
export class ConnectAccountUseCase implements IConnectAccountUseCase {
    constructor(
        @Inject('IMetaGateway') //TODO Create injection tags
        private readonly metaGateway: IMetaGateway,
        @Inject('IAccountRepository')
        private readonly accountRepository: IAccountRepository,
    ) { }

    async execute(params: IConnectAccountUseCaseRequest): Promise<void> {
        //TODO Add logger

        const { shortLivedToken, ownerName } = params;

        const longLifeToken = await this.metaGateway.getLongLifeToken(shortLivedToken);

        const user = await this.metaGateway.getUser(longLifeToken);

        const pages = await this.metaGateway.listPagesWithInstagram(longLifeToken);

        const pageWithIg = pages.find(page => page.instagram_business_account);
        if (!pageWithIg) {
            throw new Error('Page with Instagram account not found'); //TODO Improve custom error
        }

        const igAccount = pageWithIg.instagram_business_account;

        //TODO Validate account
        await this.metaGateway.signToPage(pageWithIg);

        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 60);
        await this.accountRepository.upsert({
            igUserId: igAccount.id,
            igUsername: igAccount.username,
            ownerName: ownerName || user.name,
            fbUserId: user.id,
            fbPageId: pageWithIg.id,
            accessToken: igAccount.access_token,
            tokenExpiresAt: expiresAt,
        });
    }
}