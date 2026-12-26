import React from 'react';
import CTAButton from './CTAButton';
import { COMMUNITY_LINKS } from '../data/siteData';

export default function JoinButtonsBlock({
  telegramSubtitle = 'Get Daily Tasks, Campaigns & Updates',
  youtubeSubtitle = 'Step-by-Step: How to Do Tasks & Earn',
  whatsappSubtitle = '(For Rare Updates)',
  maxWidth = 'max-w-3xl',
}) {
  return (
    <div className={`mx-auto w-full ${maxWidth} space-y-3.5`}>
      {/* Primary wide glossy Telegram button */}
      <CTAButton
        variant="telegram"
        size="lg"
        href={COMMUNITY_LINKS.telegram}
        title="Join Telegram Now"
        subtitle={telegramSubtitle}
        className="w-full"
      />

      {/* Secondary side-by-side YouTube + WhatsApp buttons */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <CTAButton
          variant="youtube"
          size="md"
          href={COMMUNITY_LINKS.youtube}
          title="Watch Full Guide on YouTube"
          subtitle={youtubeSubtitle}
          showArrow={false}
          className="w-full"
        />
        <CTAButton
          variant="whatsapp"
          size="md"
          href={COMMUNITY_LINKS.whatsapp}
          title="Join WhatsApp"
          subtitle={whatsappSubtitle}
          showArrow={false}
          className="w-full"
        />
      </div>
    </div>
  );
}
