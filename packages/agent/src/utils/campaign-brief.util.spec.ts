import {
  CAMPAIGN_BRIEFS,
  canShowCampaignBrief,
  getCampaignBrief,
} from '@genfeedai/agent/utils/campaign-brief.util';
import { describe, expect, it } from 'vitest';

describe('campaign brief starters', () => {
  it('returns distinct, review-only drafts for all three workflows', () => {
    expect(CAMPAIGN_BRIEFS).toHaveLength(3);
    const drafts = CAMPAIGN_BRIEFS.map(({ id }) => getCampaignBrief(id));
    expect(new Set(drafts).size).toBe(3);
    for (const draft of drafts) {
      expect(draft).toMatch(/selected brand context|selected brand/);
      expect(draft).toMatch(/do not/i);
      expect(draft).toMatch(/publish, or schedule anything/);
    }
  });

  it('shows only in an opted-in, empty, unblocked manual composer', () => {
    const ready = {
      enabled: true,
      manual: true,
      defaultDensity: true,
      editorReady: true,
      empty: true,
      blocked: false,
    };
    expect(canShowCampaignBrief(ready)).toBe(true);
    for (const key of Object.keys(ready) as (keyof typeof ready)[]) {
      expect(canShowCampaignBrief({ ...ready, [key]: !ready[key] })).toBe(false);
    }
  });
});
