import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogClose,
} from '@/components/ui/dialog';
import cardRoutes from '@card/routes';
import type { ICardListItem } from '@card/utils/types';
import { XIcon, SquarePenIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import AdminCardInfoContent from './AdminCardInfoContent';

interface AdminCardInfoModalProps {
  card: ICardListItem | null;
  onClose: () => void;
}
const AdminCardInfoModal = ({ card, onClose }: AdminCardInfoModalProps) => {
  return (
    <Dialog open={!!card?.id}>
      <DialogContent
        className="w-[100dvw] h-[100dvh] bg-white max-w-full !p-0"
        hideAbsoluteClose
      >
        {card ? (
          <>
            <DialogHeader className="flex flex-row justify-between gap-3 items-center p-5">
              <Link
                to={(card.artist_or_salon === 'artist'
                  ? cardRoutes.card_config_artist_cardId
                  : cardRoutes.card_config_salon_cardId
                ).replace(':cardId', card.id.toString())}
                className="bg-primary/20 flex flex-col gap-2 items-center justify-center text-center size-20 lg:size-24 text-sm lg:text-base rounded-full"
              >
                <SquarePenIcon className="!size-5" />
                ویرایش
                <br />
                کارت
              </Link>
              <DialogClose
                onClick={() => onClose()}
                className="bg-primary/20 flex flex-col items-center justify-center gap-2 size-20 lg:size-24 text-sm lg:text-base rounded-full"
              >
                <XIcon className="!size-4" />
                بستن
              </DialogClose>
            </DialogHeader>
            <AdminCardInfoContent {...card} />
          </>
        ) : (
          <></>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AdminCardInfoModal;
