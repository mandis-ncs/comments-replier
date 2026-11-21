import { IApplicationConfig } from '../../domain/interfaces/config/application-config.interface';

const DEFAULT_PORT = 4000;
const DEFAULT_GRAPH_URL = 'https://graph.facebook.com/v21.0';

/** Reads a mandatory env var and fails fast at startup when it is missing. */
const requireEnv = (name: string): string => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

export const configLoader = (): IApplicationConfig => ({
  app: {
    port: parseInt(process.env.PORT ?? String(DEFAULT_PORT), 10),
    frontendUrl: requireEnv('FRONTEND_URL'),
  },

  mongodb: {
    uri: requireEnv('MONGO_URI'),
  },

  meta: {
    appId: requireEnv('META_APP_ID'),
    appSecret: requireEnv('META_APP_SECRET'),
    graphUrl: process.env.GRAPH_URL ?? DEFAULT_GRAPH_URL,
    webhookVerifyToken: requireEnv('WEBHOOK_VERIFY_TOKEN'),
  },

  security: {
    internalApiKey: requireEnv('INTERNAL_API_KEY'),
    cronSecret: requireEnv('CRON_SECRET'),
  },
});
