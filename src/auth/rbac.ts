/** Matches User.role in the database; existing documents without role are treated as ADMIN. */
export enum UserRole {
  VIEWER = 'VIEWER',
  ANALYST = 'ANALYST',
  ADMIN = 'ADMIN',
}

export type UserWithRole = {
  role?: string;
  _id: unknown;
};

export function getRole(user: UserWithRole | null | undefined): UserRole {
  if (!user) return UserRole.VIEWER;
  const r = user.role;
  if (!r) return UserRole.ADMIN;
  if (Object.values(UserRole).includes(r as UserRole)) return r as UserRole;
  return UserRole.ADMIN;
}

export function requireAuth(context: { user?: UserWithRole }) {
  if (!context.user) throw new Error('Not authenticated');
}

export function requireRole(context: { user?: UserWithRole }, allowed: UserRole[]) {
  requireAuth(context);
  const role = getRole(context.user);
  if (!allowed.includes(role)) {
    throw new Error('Forbidden: insufficient permissions for this action');
  }
}

export function requireAdmin(context: { user?: UserWithRole }) {
  requireRole(context, [UserRole.ADMIN]);
}

export function canViewDashboard(role: UserRole): boolean {
  return [UserRole.VIEWER, UserRole.ANALYST, UserRole.ADMIN].includes(role);
}

/** Raw transaction/budget lists and category listing for the app UI. */
export function canViewRecords(role: UserRole): boolean {
  return [UserRole.ANALYST, UserRole.ADMIN].includes(role);
}

export function canMutateData(role: UserRole): boolean {
  return role === UserRole.ADMIN;
}

export function assertCanViewDashboard(context: { user?: UserWithRole }) {
  requireAuth(context);
  if (!canViewDashboard(getRole(context.user))) {
    throw new Error('Forbidden: insufficient permissions for this action');
  }
}

export function assertCanViewRecords(context: { user?: UserWithRole }) {
  requireAuth(context);
  if (!canViewRecords(getRole(context.user))) {
    throw new Error('Forbidden: insufficient permissions for this action');
  }
}

export function assertCanMutateData(context: { user?: UserWithRole }) {
  requireAuth(context);
  if (!canMutateData(getRole(context.user))) {
    throw new Error('Forbidden: insufficient permissions for this action');
  }
}
