/**
 * Application-wide constants
 */

export const ROLES = {
  PATIENT: 'patient',
  DOCTOR: 'doctor',
  ADMIN: 'admin',
};

export const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
};

export const APPROVAL_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

export const DASHBOARD_PATHS = {
  [ROLES.PATIENT]: '/dashboard/patient',
  [ROLES.DOCTOR]: '/dashboard/doctor',
  [ROLES.ADMIN]: '/dashboard/admin',
};

export const PROTECTED_PATHS = [
  '/dashboard/patient',
  '/dashboard/doctor',
  '/dashboard/admin',
  '/book',
];
