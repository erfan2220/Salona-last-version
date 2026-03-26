import { ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  //   DialogDescription,
  //   DialogFooter,
  DialogHeader,
  //   DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { DialogClose } from '@radix-ui/react-dialog';
import { XIcon } from 'lucide-react';

type Props = {
  trigger: ReactNode;
  triggerClassName?: string;
  children: ReactNode;
};

const FullScreenDialog = ({
  trigger,
  triggerClassName = '',
  children,
}: Props) => {
  return (
    <Dialog>
      <DialogTrigger className={triggerClassName}>{trigger}</DialogTrigger>
      <DialogContent
        className="w-[100dvw] h-[100dvh] bg-white max-w-full p-0"
        hideAbsoluteClose
      >
        <DialogHeader className="p-5">
          <DialogClose className="bg-primary/20 flex flex-col items-center justify-center gap-2 size-20 lg:size-24 text-sm lg:text-base rounded-full mr-auto">
            <XIcon className="!size-4" />
            بستن
          </DialogClose>
        </DialogHeader>
        <div className="w-full max-w-4xl mx-auto max-h-[calc(100dvh-7.5rem)] overflow-y-auto px-3 xs:px-5 pb-8">
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
};
export default FullScreenDialog;
