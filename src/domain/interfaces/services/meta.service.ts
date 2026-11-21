import { Account } from "../../entities/account/account.entity";

export interface IMetaGateway{
    getLongLifeToken(): Promise<string>;
    getUser(): Promise<Account>; //TODO Validate return type
    listPagesWithInstagram(): Promise<Account[]>; //TODO Validate type
    signToPage(pageId: string): Promise<void>;
}