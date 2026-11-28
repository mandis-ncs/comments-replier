import { BaseEntity, type IBaseEntity } from '../shared/base.entity';

export const ANY_KEYWORD = '*';

const escapeRegExp = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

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

  /** Higher values win when several rules match the same comment. */
  get specificity(): number {
    const mediaWeight = this._mediaId ? 2 : 0;
    const keywordWeight = this._keyword === ANY_KEYWORD ? 0 : 1;

    return mediaWeight + keywordWeight;
  }

  /** Case-insensitive, whole-word match of the keyword against the comment. */
  matches(text: string, mediaId?: string): boolean {
    if (!this._isActive) return false;
    if (this._mediaId && this._mediaId !== mediaId) return false;
    if (this._keyword === ANY_KEYWORD) return true;

    const keyword = escapeRegExp(this._keyword.trim());
    const wordCharacter = '[\\p{L}\\p{N}_]';
    const pattern = new RegExp(`(?<!${wordCharacter})${keyword}(?!${wordCharacter})`, 'iu');

    return pattern.test(text);
  }

  pickReply(): string {
    const index = Math.floor(Math.random() * this._replyTemplates.length);

    return this._replyTemplates[index]!;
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
