import type { IMetaMedia } from '../services/meta.service';

export interface IListPostsUseCase {
    execute(igUserId: string): Promise<IMetaMedia[]>;
}
