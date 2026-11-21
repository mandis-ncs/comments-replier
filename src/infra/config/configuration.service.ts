import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { IApplicationConfig } from '@/domain/interfaces/config/application-config.interface';
import { IConfigurationService } from '@/domain/interfaces/config/configuration-service.interface';

@Injectable()
export class ConfigurationService implements IConfigurationService {
  constructor(private readonly configService: ConfigService) {}

  get<K extends keyof IApplicationConfig>(key: K): IApplicationConfig[K] {
    return this.configService.get<IApplicationConfig[K]>(key);
  }
}
