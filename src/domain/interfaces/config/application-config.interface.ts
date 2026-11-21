export interface IAppConfig {
  port: number;
  frontendUrl: string;
}

export interface IMongoDbConfig {
  uri: string;
}

export interface IMetaConfig {
  appId: string;
  appSecret: string;
  graphUrl: string;
  webhookVerifyToken: string;
}

export interface ISecurityConfig {
  internalApiKey: string;
  cronSecret: string;
}

export interface IApplicationConfig {
  app: IAppConfig;
  mongodb: IMongoDbConfig;
  meta: IMetaConfig;
  security: ISecurityConfig;
}
