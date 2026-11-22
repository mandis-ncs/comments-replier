export interface IMetaUser {
    id: string;
    name: string;
}

export interface IMetaInstagramAccount {
    id: string;
    username: string;
}

export interface IMetaPage {
    id: string;
    name: string;
    access_token: string;
    instagram_business_account?: IMetaInstagramAccount;
}

export interface IMetaGateway {
    getLongLifeToken(shortLivedToken: string): Promise<string>;
    getUser(longLifeToken: string): Promise<IMetaUser>;
    listPagesWithInstagram(longLifeToken: string): Promise<IMetaPage[]>;
    signToPage(page: IMetaPage): Promise<void>;
}
