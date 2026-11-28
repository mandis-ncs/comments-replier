export interface IBaseEntity {
    id?: string | undefined;
    createdAt?: Date | undefined;
    updatedAt?: Date | undefined;
}

export interface IToObject<T> {
    toObject(): Omit<T, 'toObject'>;
}

export abstract class BaseEntity<T extends IBaseEntity> implements IBaseEntity, IToObject<T> {
    protected _id?: string | undefined;
    protected _createdAt: Date;
    protected _updatedAt?: Date | undefined;

    constructor(params: IBaseEntity) {
        this._id = params.id;
        this._createdAt = params.createdAt || new Date();
        this._updatedAt = params.updatedAt;
    }

    get id(): string | undefined {
        return this._id;
    }

    get createdAt(): Date {
        return this._createdAt;
    }

    get updatedAt(): Date | undefined {
        return this._updatedAt;
    }

    abstract toObject(): T;
}
