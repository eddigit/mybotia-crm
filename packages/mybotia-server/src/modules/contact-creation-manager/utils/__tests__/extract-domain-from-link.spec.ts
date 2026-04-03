import { extractDomainFromLink } from 'src/modules/contact-creation-manager/utils/extract-domain-from-link.util';

describe('extractDomainFromLink', () => {
  it('should extract domain from link', () => {
    const link = 'https://www.mybotia.com';
    const result = extractDomainFromLink(link);

    expect(result).toBe('mybotia.com');
  });

  it('should extract domain from link without www', () => {
    const link = 'https://mybotia.com';
    const result = extractDomainFromLink(link);

    expect(result).toBe('mybotia.com');
  });

  it('should extract domain from link without protocol', () => {
    const link = 'mybotia.com';
    const result = extractDomainFromLink(link);

    expect(result).toBe('mybotia.com');
  });

  it('should extract domain from link with path', () => {
    const link = 'https://mybotia.com/about';
    const result = extractDomainFromLink(link);

    expect(result).toBe('mybotia.com');
  });
});
