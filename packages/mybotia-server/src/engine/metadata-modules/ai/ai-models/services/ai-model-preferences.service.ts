import { Injectable } from '@nestjs/common';

import { MyBotIAConfigService } from 'src/engine/core-modules/mybotia-config/mybotia-config.service';
import { AiModelRole } from 'src/engine/metadata-modules/ai/ai-models/types/ai-model-role.enum';
import { type AiModelPreferences } from 'src/engine/metadata-modules/ai/ai-models/types/ai-model-preferences.type';

@Injectable()
export class AiModelPreferencesService {
  constructor(private readonly mybotiaConfigService: MyBotIAConfigService) {}

  getPreferences(): AiModelPreferences {
    return this.mybotiaConfigService.get('AI_MODEL_PREFERENCES');
  }

  getRecommendedModelIds(): Set<string> {
    const prefs = this.getPreferences();

    return new Set(prefs.recommendedModels ?? []);
  }

  async setModelAdminEnabled(modelId: string, enabled: boolean): Promise<void> {
    await this.togglePreferenceList(modelId, 'disabledModels', !enabled);
  }

  async setModelRecommended(
    modelId: string,
    recommended: boolean,
  ): Promise<void> {
    await this.togglePreferenceList(modelId, 'recommendedModels', recommended);
  }

  async setDefaultModel(role: AiModelRole, modelId: string): Promise<void> {
    const prefs = { ...this.getPreferences() };
    const key =
      role === AiModelRole.FAST ? 'defaultFastModels' : 'defaultSmartModels';

    const current = prefs[key] ?? [];
    const filtered = current.filter((id) => id !== modelId);

    prefs[key] = [modelId, ...filtered];

    await this.mybotiaConfigService.set('AI_MODEL_PREFERENCES', prefs);
  }

  private async togglePreferenceList(
    modelId: string,
    key: 'disabledModels' | 'recommendedModels',
    add: boolean,
  ): Promise<void> {
    const prefs = { ...this.getPreferences() };
    const current = prefs[key] ?? [];

    if (add) {
      if (!current.includes(modelId)) {
        prefs[key] = [...current, modelId];
      }
    } else {
      prefs[key] = current.filter((id) => id !== modelId);
    }

    await this.mybotiaConfigService.set('AI_MODEL_PREFERENCES', prefs);
  }
}
