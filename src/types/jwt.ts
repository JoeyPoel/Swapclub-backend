export interface JwtPayload {
  sub: string; // = userId
  email: string;
  permissionLevel: number;
}