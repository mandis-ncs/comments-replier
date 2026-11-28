import type { IRule } from '../../entities/rule/rule.entity';
import type { IRuleChanges, IRuleData } from '../repositories/rule.repository';

export interface IManageRulesUseCase {
    list(igUserId: string): Promise<IRule[]>;
    create(rule: IRuleData): Promise<IRule>;
    update(id: string, changes: IRuleChanges): Promise<IRule>;
    remove(id: string): Promise<void>;
}
