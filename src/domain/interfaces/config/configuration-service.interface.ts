import type { IApplicationConfig } from './application-config.interface';

export interface IConfigurationService {
  get<K extends keyof IApplicationConfig>(key: K): IApplicationConfig[K];
}
