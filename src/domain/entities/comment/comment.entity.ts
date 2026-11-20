import { BaseEntity, type IBaseEntity } from '../shared/base.entity';

/**
 * Already processed comment. Prevents replying twice
 * when Meta resends the webhook.
 */
export interface IComment extends IBaseEntity {
  commentId: string;
}

export class Comment extends BaseEntity<IComment> implements IComment {
  private readonly _commentId: string;

  constructor(props: IComment) {
    super(props);
    this._commentId = props.commentId;
  }

  get commentId(): string {
    return this._commentId;
  }

  toObject(): IComment {
    return {
      id: this.id,
      commentId: this._commentId,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
