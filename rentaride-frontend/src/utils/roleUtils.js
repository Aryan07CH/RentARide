import { getUserRole } from './auth';

export const ROLES = {
  ADMIN: 'ADMIN',
  VENDOR: 'VENDOR',
  CUSTOMER: 'CUSTOMER'
};

export const isAdmin = () => {
  return getUserRole() === ROLES.ADMIN;
};

export const isVendor = () => {
  return getUserRole() === ROLES.VENDOR;
};

export const isCustomer = () => {
  return getUserRole() === ROLES.CUSTOMER;
};

export const getDashboardRoute = (role) => {
  switch (role) {
    case ROLES.ADMIN:
      return '/admin/dashboard';
    case ROLES.VENDOR:
      return '/vendor/dashboard';
    case ROLES.CUSTOMER:
      return '/customer/dashboard';
    default:
      return '/login';
  }
};