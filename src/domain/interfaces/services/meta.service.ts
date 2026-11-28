export interface IMetaToken {
    accessToken: string;
    expiresInSeconds?: number | undefined;
}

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

export interface IMetaMedia {
    id: string;
    caption?: string;
    media_type?: string;
    media_url?: string;
    thumbnail_url?: string;
    permalink?: string;
    timestamp?: string;
}

export interface IPrivateReplyParams {
    pageId: string;
    pageAccessToken: string;
    commentId: string;
    message: string;
}

export interface IMetaGateway {
    getLongLivedToken(token: string): Promise<IMetaToken>;
    getUser(accessToken: string): Promise<IMetaUser>;
    listPagesWithInstagram(accessToken: string): Promise<IMetaPage[]>;
    subscribeToPage(page: IMetaPage): Promise<void>;
    listMedia(igUserId: string, accessToken: string): Promise<IMetaMedia[]>;
    replyToComment(commentId: string, message: string, accessToken: string): Promise<void>;
    sendPrivateReply(params: IPrivateReplyParams): Promise<void>;
}
