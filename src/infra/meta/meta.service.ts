import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { type AxiosRequestConfig } from 'axios';

import { ExternalServiceError } from '../../domain/errors/domain.errors';
import type { IApplicationConfig } from '../../domain/interfaces/config/application-config.interface';
import type {
    IMetaGateway,
    IMetaMedia,
    IMetaPage,
    IMetaToken,
    IMetaUser,
    IPrivateReplyParams,
} from '../../domain/interfaces/services/meta.service';

const REQUEST_TIMEOUT_MS = 10_000;
const MEDIA_PAGE_SIZE = 12;
const PAGES_PAGE_SIZE = 100;

@Injectable()
export class MetaGateway implements IMetaGateway {
    constructor(
        private readonly configService: ConfigService<IApplicationConfig, true>,
    ) { }

    private get meta() {
        return this.configService.get('meta', { infer: true });
    }

    async getLongLivedToken(token: string): Promise<IMetaToken> {
        const { appId, appSecret } = this.meta;

        const data = await this.request<{ access_token: string; expires_in?: number }>({
            url: '/oauth/access_token',
            params: {
                grant_type: 'fb_exchange_token',
                client_id: appId,
                client_secret: appSecret,
                fb_exchange_token: token,
            },
        });

        return { accessToken: data.access_token, expiresInSeconds: data.expires_in };
    }

    async getUser(accessToken: string): Promise<IMetaUser> {
        return this.request<IMetaUser>({
            url: '/me',
            params: { fields: 'id,name', access_token: accessToken },
        });
    }

    /** Lists the user's pages, including the linked Instagram business account when there is one. */
    async listPagesWithInstagram(accessToken: string): Promise<IMetaPage[]> {
        const { data } = await this.request<{ data: IMetaPage[] }>({
            url: '/me/accounts',
            params: {
                fields: 'id,name,access_token,instagram_business_account{id,username}',
                limit: PAGES_PAGE_SIZE,
                access_token: accessToken,
            },
        });

        return data;
    }

    /** Subscribes the app to the page webhook, using the page's own access token. */
    async subscribeToPage(page: IMetaPage): Promise<void> {
        await this.request({
            method: 'POST',
            url: `/${page.id}/subscribed_apps`,
            params: {
                subscribed_fields: this.meta.pageSubscribedFields,
                access_token: page.access_token,
            },
        });
    }

    async listMedia(igUserId: string, accessToken: string): Promise<IMetaMedia[]> {
        const { data } = await this.request<{ data: IMetaMedia[] }>({
            url: `/${igUserId}/media`,
            params: {
                fields: 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp',
                limit: MEDIA_PAGE_SIZE,
                access_token: accessToken,
            },
        });

        return data;
    }

    async replyToComment(commentId: string, message: string, accessToken: string): Promise<void> {
        await this.request({
            method: 'POST',
            url: `/${encodeURIComponent(commentId)}/replies`,
            data: { message },
            params: { access_token: accessToken },
        });
    }

    async sendPrivateReply({ pageId, pageAccessToken, commentId, message }: IPrivateReplyParams): Promise<void> {
        await this.request({
            method: 'POST',
            url: `/${pageId}/messages`,
            data: { recipient: { comment_id: commentId }, message: { text: message } },
            params: { access_token: pageAccessToken },
        });
    }

    /** Converts HTTP failures into domain errors, so tokens in the request never reach the logs. */
    private async request<T>(config: AxiosRequestConfig): Promise<T> {
        try {
            const response = await axios.request<T>({
                baseURL: this.meta.graphUrl,
                timeout: REQUEST_TIMEOUT_MS,
                ...config,
            });

            return response.data;
        } catch (error) {
            if (!axios.isAxiosError<{ error?: { message?: string } }>(error)) throw error;

            const reason = error.response?.data?.error?.message ?? error.message;

            throw new ExternalServiceError(`Meta API request failed: ${reason}`);
        }
    }
}
