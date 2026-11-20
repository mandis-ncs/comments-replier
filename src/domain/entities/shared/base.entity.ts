export interface IBaseEntity {
    id?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IToObject<T> {
    toObject(): Omit<T, 'toObject'>;
}

export abstract class BaseEntity<T extends IBaseEntity> implements IBaseEntity, IToObject<T> {
    protected _id?: string;
    protected _createdAt?: Date;
    protected _updatedAt?: Date;
    
    constructor(params: IBaseEntity) {
        this._id = params.id;
        this._createdAt = params.createdAt || new Date();
        this._updatedAt = params.updatedAt;
    }

    get id(): string {
        return this._id;
    }

    get createdAt(): Date {
        return this._createdAt;
    }

    get updatedAt(): Date {
        return this._updatedAt;
    }

    abstract toObject(): T;
}