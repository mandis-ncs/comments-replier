import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, type HydratedDocument, type Model } from 'mongoose';

import { Rule } from '../../../domain/entities/rule/rule.entity';
import type { IRuleChanges, IRuleData, IRuleRepository } from '../../../domain/interfaces/repositories/rule.repository';
import { RuleModel } from '../schemas/rule.schema';

export type TRuleDocument = HydratedDocument<RuleModel>;

@Injectable()
export class RuleRepository implements IRuleRepository {
    constructor(
        @InjectModel(RuleModel.name)
        private readonly ruleModel: Model<RuleModel>,
    ) { }

    async create(rule: IRuleData): Promise<Rule> {
        const { dmMessage, mediaId, ...required } = rule;

        const document = await this.ruleModel.create({
            ...required,
            ...(mediaId && { mediaId }),
            ...(dmMessage && { dmMessage }),
        });

        return this.mapToEntity(document);
    }

    async update(id: string, changes: IRuleChanges): Promise<Rule | null> {
        if (!isValidObjectId(id)) return null;

        const { dmMessage, ...rest } = changes;

        const document = await this.ruleModel.findByIdAndUpdate(
            id,
            {
                $set: { ...rest, ...(dmMessage && { dmMessage }) },
                ...(dmMessage === '' && { $unset: { dmMessage: 1 } }),
            },
            { returnDocument: 'after' },
        );

        return document ? this.mapToEntity(document) : null;
    }

    async delete(id: string): Promise<boolean> {
        if (!isValidObjectId(id)) return false;

        const document = await this.ruleModel.findByIdAndDelete(id);

        return document !== null;
    }

    async findByAccount(igUserId: string): Promise<Rule[]> {
        const documents = await this.ruleModel.find({ igUserId }).sort({ createdAt: -1 });

        return documents.map(document => this.mapToEntity(document));
    }

    async findActiveByAccount(igUserId: string): Promise<Rule[]> {
        const documents = await this.ruleModel.find({ igUserId, isActive: true });

        return documents.map(document => this.mapToEntity(document));
    }

    private mapToEntity(document: TRuleDocument): Rule {
        const { _id, ...data } = document.toObject();

        return new Rule({ ...data, id: _id.toString() });
    }
}
