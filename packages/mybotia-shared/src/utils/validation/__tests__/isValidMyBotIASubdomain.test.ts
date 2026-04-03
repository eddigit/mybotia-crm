import { isValidMyBotIASubdomain } from '@/utils/validation/isValidMyBotIASubdomain';

describe('isValidMyBotIASubdomain', () => {
  describe('valid subdomains', () => {
    it('should accept standard alphanumeric subdomains', () => {
      expect(isValidMyBotIASubdomain('abc')).toBe(true);
      expect(isValidMyBotIASubdomain('test123')).toBe(true);
      expect(isValidMyBotIASubdomain('company1')).toBe(true);
      expect(isValidMyBotIASubdomain('workspace2024')).toBe(true);
    });

    it('should accept subdomains with hyphens in the middle', () => {
      expect(isValidMyBotIASubdomain('my-company')).toBe(true);
      expect(isValidMyBotIASubdomain('test-workspace')).toBe(true);
      expect(isValidMyBotIASubdomain('multi-word-subdomain')).toBe(true);
      expect(isValidMyBotIASubdomain('a-b-c-d-e')).toBe(true);
    });

    it('should accept minimum length subdomains (3 characters)', () => {
      expect(isValidMyBotIASubdomain('abc')).toBe(true);
      expect(isValidMyBotIASubdomain('a1b')).toBe(true);
      expect(isValidMyBotIASubdomain('a-b')).toBe(true);
    });

    it('should accept maximum length subdomains (30 characters)', () => {
      const exactly30 = 'a' + 'b'.repeat(28) + 'c';

      expect(exactly30.length).toBe(30);
      expect(isValidMyBotIASubdomain(exactly30)).toBe(true);
    });

    it('should accept numeric-only subdomains', () => {
      expect(isValidMyBotIASubdomain('123')).toBe(true);
      expect(isValidMyBotIASubdomain('456789')).toBe(true);
      expect(isValidMyBotIASubdomain('1-2-3')).toBe(true);
    });
  });

  describe('invalid subdomains', () => {
    it('should reject empty strings', () => {
      expect(isValidMyBotIASubdomain('')).toBe(false);
    });

    it('should reject subdomains shorter than 3 characters', () => {
      expect(isValidMyBotIASubdomain('a')).toBe(false);
      expect(isValidMyBotIASubdomain('ab')).toBe(false);
    });

    it('should reject subdomains longer than 30 characters', () => {
      const tooLong = 'a'.repeat(31);

      expect(isValidMyBotIASubdomain(tooLong)).toBe(false);
    });

    it('should reject subdomains starting with a hyphen', () => {
      expect(isValidMyBotIASubdomain('-test')).toBe(false);
      expect(isValidMyBotIASubdomain('-abc')).toBe(false);
    });

    it('should reject subdomains ending with a hyphen', () => {
      expect(isValidMyBotIASubdomain('test-')).toBe(false);
      expect(isValidMyBotIASubdomain('abc-')).toBe(false);
    });

    it('should reject subdomains with uppercase letters', () => {
      expect(isValidMyBotIASubdomain('Test')).toBe(false);
      expect(isValidMyBotIASubdomain('MyCompany')).toBe(false);
      expect(isValidMyBotIASubdomain('WORKSPACE')).toBe(false);
    });

    it('should reject subdomains with special characters', () => {
      expect(isValidMyBotIASubdomain('test@company')).toBe(false);
      expect(isValidMyBotIASubdomain('my_workspace')).toBe(false);
      expect(isValidMyBotIASubdomain('test.company')).toBe(false);
      expect(isValidMyBotIASubdomain('workspace#1')).toBe(false);
    });

    it('should reject subdomains with spaces', () => {
      expect(isValidMyBotIASubdomain('test company')).toBe(false);
      expect(isValidMyBotIASubdomain(' test')).toBe(false);
      expect(isValidMyBotIASubdomain('test ')).toBe(false);
    });

    it('should reject subdomains starting with "api-"', () => {
      expect(isValidMyBotIASubdomain('api-test')).toBe(false);
      expect(isValidMyBotIASubdomain('api-company')).toBe(false);
      expect(isValidMyBotIASubdomain('api-123')).toBe(false);
    });

    it('should accept subdomains containing "api" not as prefix', () => {
      expect(isValidMyBotIASubdomain('myapi')).toBe(true);
      expect(isValidMyBotIASubdomain('rapid')).toBe(true);
    });

    it('should reject subdomains with only hyphens', () => {
      expect(isValidMyBotIASubdomain('---')).toBe(false);
      expect(isValidMyBotIASubdomain('----')).toBe(false);
    });

    it('should reject whitespace-only strings', () => {
      expect(isValidMyBotIASubdomain('   ')).toBe(false);
      expect(isValidMyBotIASubdomain('\t')).toBe(false);
      expect(isValidMyBotIASubdomain('\n')).toBe(false);
    });

    it('should reject unicode characters', () => {
      expect(isValidMyBotIASubdomain('café')).toBe(false);
      expect(isValidMyBotIASubdomain('tëst')).toBe(false);
    });
  });
});
