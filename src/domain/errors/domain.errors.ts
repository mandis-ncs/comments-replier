export abstract class DomainError extends Error {
    constructor(message: string) {
        super(message);
        this.name = new.target.name;
    }
}

export class NotFoundError extends DomainError { }

export class UnprocessableError extends DomainError { }

export class ExternalServiceError extends DomainError { }
