import { type ExecutionContext, UnauthorizedException } from '@nestjs/common';

import { McpAuthGuard } from 'src/engine/api/mcp/guards/mcp-auth.guard';
import { MyBotIAConfigService } from 'src/engine/core-modules/mybotia-config/mybotia-config.service';
import { JwtAuthGuard } from 'src/engine/guards/jwt-auth.guard';

describe('McpAuthGuard', () => {
  let guard: McpAuthGuard;
  let jwtAuthGuard: jest.Mocked<JwtAuthGuard>;
  let mybotiaConfigService: jest.Mocked<MyBotIAConfigService>;

  const mockSetHeader = jest.fn();
  const mockContext = {
    switchToHttp: () => ({
      getResponse: () => ({ setHeader: mockSetHeader }),
      getRequest: () => ({}),
    }),
  } as unknown as ExecutionContext;

  beforeEach(() => {
    jwtAuthGuard = {
      canActivate: jest.fn(),
    } as unknown as jest.Mocked<JwtAuthGuard>;
    mybotiaConfigService = {
      get: jest.fn().mockReturnValue('https://crm.example.com'),
    } as unknown as jest.Mocked<MyBotIAConfigService>;

    guard = new McpAuthGuard(jwtAuthGuard, mybotiaConfigService);
    mockSetHeader.mockClear();
  });

  it('should return true when JwtAuthGuard passes', async () => {
    jwtAuthGuard.canActivate.mockResolvedValue(true);

    const result = await guard.canActivate(mockContext);

    expect(result).toBe(true);
    expect(mockSetHeader).not.toHaveBeenCalled();
  });

  it('should set WWW-Authenticate header and throw when auth fails', async () => {
    jwtAuthGuard.canActivate.mockResolvedValue(false);

    await expect(guard.canActivate(mockContext)).rejects.toThrow(
      UnauthorizedException,
    );

    expect(mockSetHeader).toHaveBeenCalledWith(
      'WWW-Authenticate',
      'Bearer resource_metadata="https://crm.example.com/.well-known/oauth-protected-resource"',
    );
  });
});
