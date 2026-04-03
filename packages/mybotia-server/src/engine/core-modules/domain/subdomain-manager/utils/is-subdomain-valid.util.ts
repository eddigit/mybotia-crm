import { RESERVED_SUBDOMAINS } from 'mybotia-shared/constants';
import { isValidMyBotIASubdomain } from 'mybotia-shared/utils';

export const isSubdomainValid = (subdomain: string) => {
  return (
    isValidMyBotIASubdomain(subdomain) &&
    !RESERVED_SUBDOMAINS.includes(subdomain.toLowerCase())
  );
};
