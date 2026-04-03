import { SUBDOMAIN_PATTERN } from '@/constants/SubdomainPattern';

export const isValidMyBotIASubdomain = (subdomain: string): boolean => {
  return SUBDOMAIN_PATTERN.test(subdomain);
};
