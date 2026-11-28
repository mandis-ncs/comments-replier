import { BaseEntity, type IBaseEntity } from '../shared/base.entity';

export interface IAccount extends IBaseEntity {
  ownerName: string;
  fbUserId: string;
  fbPageId: string;
  igUserId: string;
  igUsername: string;
  /** Page access token, used for every call made on behalf of the account. */
  accessToken: string;
  /** Long-lived user token, only used to renew the page access token. */
  userAccessToken: string;
  tokenExpiresAt: Date;
}

export class Account extends BaseEntity<IAccount> implements IAccount {
  private readonly _ownerName: string;
  private readonly _fbUserId: string;
  private readonly _fbPageId: string;
  private readonly _igUserId: string;
  private readonly _igUsername: string;
  private readonly _accessToken: string;
  private readonly _userAccessToken: string;
  private readonly _tokenExpiresAt: Date;

  constructor(props: IAccount) {
    super(props);
    this._ownerName = props.ownerName;
    this._fbUserId = props.fbUserId;
    this._fbPageId = props.fbPageId;
    this._igUserId = props.igUserId;
    this._igUsername = props.igUsername;
    this._accessToken = props.accessToken;
    this._userAccessToken = props.userAccessToken;
    this._tokenExpiresAt = props.tokenExpiresAt;
  }

  get ownerName(): string {
    return this._ownerName;
  }

  get fbUserId(): string {
    return this._fbUserId;
  }

  get fbPageId(): string {
    return this._fbPageId;
  }

  get igUserId(): string {
    return this._igUserId;
  }

  get igUsername(): string {
    return this._igUsername;
  }

  get accessToken(): string {
    return this._accessToken;
  }

  get userAccessToken(): string {
    return this._userAccessToken;
  }

  get tokenExpiresAt(): Date {
    return this._tokenExpiresAt;
  }

  toObject(): IAccount {
    return {
      id: this.id,
      ownerName: this._ownerName,
      fbUserId: this._fbUserId,
      fbPageId: this._fbPageId,
      igUserId: this._igUserId,
      igUsername: this._igUsername,
      accessToken: this._accessToken,
      userAccessToken: this._userAccessToken,
      tokenExpiresAt: this._tokenExpiresAt,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
