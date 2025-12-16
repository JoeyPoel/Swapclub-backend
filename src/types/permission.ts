/**
 * Permission Levels:
 * 1: Owner
 * 2: Admin
 * 3: Volunteer
 */
export type PermissionLevel = 1 | 2 | 3

export enum Permission {
  OWNER = 1,
  ADMIN = 2,
  VOLUNTEER = 3
}