/**
 * A starter is an editable draft, not an executable action. The native agent
 * owns authentication, brand context, model selection and approval decisions.
 */
export const CAMPAIGN_BRIEFS = [
  {
    id: 'brand',
    title: 'Learn my brand',
    description: 'Discover voice, audience and visual identity.',
    prompt:
      'Help me discover my brand. Ask for the website URL if it is missing. Read the selected brand context and assess its completeness, then propose a brand profile with audience, tone, positioning, colors, and content pillars. Mark uncertain details as questions. Return a text preview only; do not create or modify a brand, initiate media jobs, spend money, publish, or schedule anything.',
  },
  {
    id: 'week',
    title: 'Plan my week',
    description: 'Turn a goal into a seven-day content plan.',
    prompt:
      'Help me plan one week of social content. Read the selected brand context first, and ask me for one campaign goal if it is missing. Propose seven days of original content, with channel, format, hook, caption, visual brief, and call to action. Return a reviewable text plan only; do not create posts, initiate media jobs, spend money, publish, or schedule anything.',
  },
  {
    id: 'review',
    title: 'Review performance',
    description: 'Find what worked and what to test next.',
    prompt:
      'Review the available campaign and social performance for the selected brand. Use read-only analytics and distinguish measured results from assumptions. Recommend three practical experiments and the metrics to watch. If data is missing, explain what is needed. Do not modify campaigns, create posts, spend money, publish, or schedule anything.',
  },
] as const;

export type CampaignBriefId = (typeof CAMPAIGN_BRIEFS)[number]['id'];

export function getCampaignBrief(id: CampaignBriefId): string {
  const brief = CAMPAIGN_BRIEFS.find((item) => item.id === id);
  return brief?.prompt ?? '';
}

type CampaignBriefVisibility = {
  enabled: boolean;
  manual: boolean;
  defaultDensity: boolean;
  editorReady: boolean;
  empty: boolean;
  blocked: boolean;
};

/** Only the opted-in new-thread composer is allowed to display the launcher. */
export function canShowCampaignBrief({
  enabled,
  manual,
  defaultDensity,
  editorReady,
  empty,
  blocked,
}: CampaignBriefVisibility): boolean {
  return enabled && manual && defaultDensity && editorReady && empty && !blocked;
}
