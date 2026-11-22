import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import axios from "axios";

import { IApplicationConfig } from "../../domain/interfaces/config/application-config.interface";
import { IMetaGateway, IMetaPage, IMetaUser } from "../../domain/interfaces/services/meta.service";

const PAGE_SUBSCRIBED_FIELDS = "feed";

@Injectable()
export class metaGateway implements IMetaGateway {
    constructor(
        private readonly configService: ConfigService<IApplicationConfig, true>,
    ) { }

    private get meta() {
        return this.configService.get("meta", { infer: true });
    }

    /** Exchanges the short-lived user token for a long-lived one (60 days). */
    async getLongLifeToken(shortLivedToken: string): Promise<string> {
        const { appId, appSecret, graphUrl } = this.meta;

        const response = await axios.get<{ access_token: string }>(
            `${graphUrl}/oauth/access_token`,
            {
                params: {
                    grant_type: "fb_exchange_token",
                    client_id: appId,
                    client_secret: appSecret,
                    fb_exchange_token: shortLivedToken,
                },
            },
        );

        return response.data.access_token;
    }

    async getUser(longLifeToken: string): Promise<IMetaUser> {
        const response = await axios.get<IMetaUser>(`${this.meta.graphUrl}/me`, {
            params: { fields: "id,name", access_token: longLifeToken },
        });

        return response.data;
    }

    /** Lists the user's pages, including the linked Instagram business account when there is one. */
    async listPagesWithInstagram(longLifeToken: string): Promise<IMetaPage[]> {
        const response = await axios.get<{ data: IMetaPage[] }>(
            `${this.meta.graphUrl}/me/accounts`,
            {
                params: {
                    fields: "id,name,access_token,instagram_business_account{id,username}",
                    access_token: longLifeToken,
                },
            },
        );

        return response.data.data;
    }

    /** Subscribes the app to the page webhook, using the page's own access token. */
    async signToPage(page: IMetaPage): Promise<void> {
        await axios.post(`${this.meta.graphUrl}/${page.id}/subscribed_apps`, null, {
            params: {
                subscribed_fields: PAGE_SUBSCRIBED_FIELDS,
                access_token: page.access_token,
            },
        });
    }
}
