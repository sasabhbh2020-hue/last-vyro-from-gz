export type Bindings = {
  DB: D1Database
  R2: R2Bucket
  JWT_SECRET?: string
}

export type AppEnv = {
  Bindings: Bindings
  Variables: {
    adminUsername?: string
  }
}

export const FALLBACK_JWT_SECRET =
  'vyro-development-studio-fallback-secret-key-v1-change-in-wrangler-secret'
