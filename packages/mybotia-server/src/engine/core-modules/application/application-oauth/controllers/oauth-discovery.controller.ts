import { Controller, Get, UseGuards } from '@nestjs/common';

import { ALL_OAUTH_SCOPES } from 'src/engine/core-modules/application/application-oauth/constants/oauth-scopes';
import { ApplicationRegistrationService } from 'src/engine/core-modules/application/application-registration/application-registration.service';
import { MyBotIAConfigService } from 'src/engine/core-modules/mybotia-config/mybotia-config.service';
import { NoPermissionGuard } from 'src/engine/guards/no-permission.guard';
import { PublicEndpointGuard } from 'src/engine/guards/public-endpoint.guard';
import { DomainServerConfigService } from 'src/engine/core-modules/domain/domain-server-config/services/domain-server-config.service';
import { MYBOTIA_CLI_APPLICATION_REGISTRATION } from 'src/engine/workspace-manager/mybotia-standard-application/constants/mybotia-cli-application-registration.constant';

@Controller('.well-known')
export class OAuthDiscoveryController {
  constructor(
    private readonly mybotiaConfigService: MyBotIAConfigService,
    private readonly domainServerConfigService: DomainServerConfigService,
    private readonly applicationRegistrationService: ApplicationRegistrationService,
  ) {}

  @Get('oauth-authorization-server')
  @UseGuards(PublicEndpointGuard, NoPermissionGuard)
  async getAuthorizationServerMetadata() {
    const serverUrl = this.mybotiaConfigService.get('SERVER_URL');

    const frontUrl = this.domainServerConfigService.getFrontUrl().toString();

    const cliRegistration =
      await this.applicationRegistrationService.findOneByUniversalIdentifier(
        MYBOTIA_CLI_APPLICATION_REGISTRATION.universalIdentifier,
      );

    return {
      issuer: serverUrl,
      authorization_endpoint: `${frontUrl.replace(/\/$/, '')}/authorize`,
      token_endpoint: `${serverUrl}/oauth/token`,
      registration_endpoint: `${serverUrl}/oauth/register`,
      revocation_endpoint: `${serverUrl}/oauth/revoke`,
      introspection_endpoint: `${serverUrl}/oauth/introspect`,
      scopes_supported: ALL_OAUTH_SCOPES,
      response_types_supported: ['code'],
      grant_types_supported: [
        'authorization_code',
        'client_credentials',
        'refresh_token',
      ],
      code_challenge_methods_supported: ['S256'],
      token_endpoint_auth_methods_supported: ['client_secret_post', 'none'],
      revocation_endpoint_auth_methods_supported: ['client_secret_post'],
      introspection_endpoint_auth_methods_supported: ['client_secret_post'],
      ...(cliRegistration
        ? { cli_client_id: cliRegistration.oAuthClientId }
        : {}),
    };
  }

  // RFC 9728: OAuth 2.0 Protected Resource Metadata
  @Get('oauth-protected-resource')
  @UseGuards(PublicEndpointGuard, NoPermissionGuard)
  getProtectedResourceMetadata() {
    const serverUrl = this.mybotiaConfigService.get('SERVER_URL');

    return {
      resource: `${serverUrl}/mcp`,
      authorization_servers: [serverUrl],
      scopes_supported: ALL_OAUTH_SCOPES,
      bearer_methods_supported: ['header'],
    };
  }
}
