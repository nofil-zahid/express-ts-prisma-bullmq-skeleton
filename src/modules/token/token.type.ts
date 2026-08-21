import type { TokenType } from '../../database/generated/prisma/client.ts';

export interface TokenMetadata {
  passwordVersion?: number;
}

export interface TokenPayload {
  sub: string;
  type: TokenType;
  iat: number;
  exp: number;
  jti?: string;
  metadata?: TokenMetadata;
}

export interface TokenDetail {
  token: string;
  expires: Date;
}

export interface AuthTokens {
  access: TokenDetail;
  refresh: TokenDetail;
}
