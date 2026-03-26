import { cn } from '@/utils/cn';
import { shareContanctLink } from '@card/utils/contanct';
import { Share2Icon } from 'lucide-react';
import { HoverTooltip } from '@/components/ui/tooltip';

const ShareCardLinkButton = ({
  className,
  link,
}: {
  className?: string;
  link: string;
}) => {
  return (
    <HoverTooltip label="اشتراک گذاری لینک کوتاه">
      <button
        className={cn('min-w-14 min-h-14', className)}
        onClick={() => shareContanctLink({ link })}
      >
        <Share2Icon className="absolute transition-all size-[45%]" />
      </button>
    </HoverTooltip>
  );
};

export default ShareCardLinkButton;
