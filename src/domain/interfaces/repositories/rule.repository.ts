import type { IRule, Rule } from '../../entities/rule/rule.entity';

export type IRuleData = Omit<IRule, 'id' | 'createdAt' | 'updatedAt'>;

/** An empty `dmMessage` removes the direct message from the rule. */
export type IRuleChanges = Partial<Pick<IRuleData, 'keyword' | 'replyTemplates' | 'dmMessage' | 'isActive'>>;

export interface IRuleRepository {
    create(rule: IRuleData): Promise<Rule>;
    update(id: string, changes: IRuleChanges): Promise<Rule | null>;
    delete(id: string): Promise<boolean>;
    findByAccount(igUserId: string): Promise<Rule[]>;
    findActiveByAccount(igUserId: string): Promise<Rule[]>;
}
