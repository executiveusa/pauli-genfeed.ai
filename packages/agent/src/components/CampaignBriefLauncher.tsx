import {
  CAMPAIGN_BRIEFS,
  type CampaignBriefId,
} from '@genfeedai/agent/utils/campaign-brief.util';
import { ButtonVariant } from '@genfeedai/contracts';
import { Button } from '@ui/primitives/button';
import { CalendarDays, Fingerprint, Mic, TrendingUp } from 'lucide-react';
import type { ReactElement } from 'react';

const BRIEF_ICONS = {
  brand: Fingerprint,
  week: CalendarDays,
  review: TrendingUp,
} as const;

type CampaignBriefLauncherProps = {
  canUseVoice: boolean;
  onSpeak: () => void;
  onSelect: (id: CampaignBriefId) => void;
};

/** New-thread shortcuts: every action fills the existing editable composer. */
export function CampaignBriefLauncher({
  canUseVoice,
  onSpeak,
  onSelect,
}: CampaignBriefLauncherProps): ReactElement {
  return (
    <section
      aria-label="Campaign brief starters"
      className="mb-2 flex flex-col gap-2 rounded-xl border border-border bg-card/70 p-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-foreground">
            Your next campaign
          </h3>
          <p className="text-xs leading-5 text-muted-foreground">
            {canUseVoice
              ? 'Speak a brief or start with a template.'
              : 'Type a brief or start with a template.'}
          </p>
        </div>
        {canUseVoice ? (
          <Button
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-foreground px-3 text-xs font-semibold text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            onClick={onSpeak}
            textTransform="none"
            variant={ButtonVariant.UNSTYLED}
            withWrapper={false}
          >
            <Mic aria-hidden="true" className="size-4" />
            Speak brief
          </Button>
        ) : null}
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {CAMPAIGN_BRIEFS.map((brief) => {
          const Icon = BRIEF_ICONS[brief.id];
          return (
            <Button
              className="flex min-h-10 min-w-0 flex-col items-start justify-center gap-1 rounded-lg border border-border px-2 py-2 text-left text-xs font-medium sm:flex-row sm:items-center sm:justify-start sm:gap-2 text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              key={brief.id}
              onClick={() => onSelect(brief.id)}
              title={brief.description}
              textTransform="none"
              variant={ButtonVariant.UNSTYLED}
              withWrapper={false}
            >
              <Icon
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground"
              />
              <span>{brief.title}</span>
            </Button>
          );
        })}
      </div>
      <p className="text-[11px] leading-4 text-muted-foreground">
        Edit the brief before sending. Manual approval stays on.
      </p>
    </section>
  );
}
