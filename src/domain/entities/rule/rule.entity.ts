import { BaseEntity, type IBaseEntity } from '../shared/base.entity';

export interface IRule extends IBaseEntity {
  igUserId: string;
  /** When absent, the rule applies to all media of the account. */
  mediaId?: string | undefined;
  /** E.g. "WANT" or "*" (any comment). */
  keyword: string;
  replyTemplates: string[];
  dmMessage?: string | undefined;
  isActive: boolean;
}

export class Rule extends BaseEntity<IRule> implements IRule {
  private readonly _igUserId: string;
  private readonly _mediaId: string | undefined;
  private readonly _keyword: string;
  private readonly _replyTemplates: string[];
  private readonly _dmMessage: string | undefined;
  private readonly _isActive: boolean;

  constructor(props: IRule) {
    super(props);
    this._igUserId = props.igUserId;
    this._mediaId = props.mediaId;
    this._keyword = props.keyword;
    this._replyTemplates = props.replyTemplates;
    this._dmMessage = props.dmMessage;
    this._isActive = props.isActive;
  }

  get igUserId(): string {
    return this._igUserId;
  }

  get mediaId(): string | undefined {
    return this._mediaId;
  }

  get keyword(): string {
    return this._keyword;
  }

  get replyTemplates(): string[] {
    return this._replyTemplates;
  }

  get dmMessage(): string | undefined {
    return this._dmMessage;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  toObject(): IRule {
    return {
      id: this.id,
      igUserId: this._igUserId,
      mediaId: this._mediaId,
      keyword: this._keyword,
      replyTemplates: this._replyTemplates,
      dmMessage: this._dmMessage,
      isActive: this._isActive,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
