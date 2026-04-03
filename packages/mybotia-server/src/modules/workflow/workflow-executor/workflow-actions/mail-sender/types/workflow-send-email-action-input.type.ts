import { type EmailRecipients } from 'mybotia-shared/workflow';

export type WorkflowSendEmailActionInput = {
  connectedAccountId: string;
  recipients: EmailRecipients;
  subject?: string;
  body?: string;
  inReplyTo?: string;
};
