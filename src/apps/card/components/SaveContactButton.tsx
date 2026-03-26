import { cn } from '@/utils/cn';
import { saveContanct } from '@card/utils/contanct';
import { SaveIcon, UserPlusIcon } from 'lucide-react';
import { HoverTooltip } from '@/components/ui/tooltip';

const SaveContactButton = ({
  className,
  contactName,
  phoneNumber,
}: {
  className?: string;
  contactName: string;
  phoneNumber: string;
}) => {
  return (
    <HoverTooltip label="ذخیره در مخاطبین">
      <button
        className={cn('min-w-14 min-h-14 group', className)}
        onClick={() => saveContanct({ contactName, phoneNumber })}
      >
        <SaveIcon className="absolute group-hover:opacity-0 transition-all size-1/2" />
        <UserPlusIcon className="absolute opacity-0 group-hover:opacity-100 transition-all size-1/2" />
      </button>
    </HoverTooltip>
  );
};

export default SaveContactButton;
