import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';

export const allowRequestsToMyBotIAIconsState = createAtomState<boolean>({
  key: 'allowRequestsToMyBotIAIcons',
  defaultValue: true,
});
