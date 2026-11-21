import { Account } from "../../entities/account/account.entity";

export interface IMetaGateway{
    getLongLifeToken(shortLivedToken: string): Promise<string>;
    getUser(longLifeToken: string): Promise<Account>; //TODO Validate return type
    listPagesWithInstagram(longLifeToken: string): Promise<Account[]>; //TODO Validate type
    signToPage(pageId: string): Promise<void>;
}