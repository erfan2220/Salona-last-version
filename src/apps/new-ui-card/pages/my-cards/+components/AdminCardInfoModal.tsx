import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogClose,
} from "@/components/ui/dialog";
import cardRoutes from "@card/routes";
import type { ICardListItem } from "@card/utils/types";
import { XIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AdminCardInfoContent from "./AdminCardInfoContent";

interface AdminCardInfoModalProps {
  card: ICardListItem | null;
  onClose: () => void;
}

const AdminCardInfoModal = ({ card, onClose }: AdminCardInfoModalProps) => {
  const navigate = useNavigate();

  if (!card) return null;

  const editPath = (
    card.artist_or_salon === "artist"
      ? cardRoutes.card_config_artist_cardId
      : cardRoutes.card_config_salon_cardId
  ).replace(":cardId", card.id.toString());

  return (
    <Dialog open={!!card?.id}>
      <DialogContent
        className="w-[100dvw]  max-w-3xl mx-auto h-[100dvh] bg-white  !p-0"
        hideAbsoluteClose
      >
        <>
          <DialogHeader className="flex flex-row justify-between items-center p-5">
            {/* <Link
              to={editPath}
              className="bg-primary/20 flex fixed top-0 left-0 flex-col gap-2 items-center justify-center text-center size-20 lg:size-24 text-sm lg:text-base rounded-full"
            >
              <SquarePenIcon className="!size-5" />
              ویرایش
              <br />
              کارت
            </Link> */}

            <DialogClose
              onClick={onClose}
              className="bg-[#78788029] flex fixed top-2 right-2 flex-col items-center justify-center gap-2 size-10 rounded-full"
            >
              <XIcon size={30} color="#999999" />
            </DialogClose>
          </DialogHeader>

          <AdminCardInfoContent {...card} />

          <div className="w-full py-4 max-w-3xl mx-auto flex items-center gap-4 px-4">
            <button
              onClick={() => navigate("/card/my-cards")}
              className="text-lg font-semibold text-[#76558F] border-2 border-[#A780C3] rounded-full bg-white py-2 w-1/3"
            >
              بستن
            </button>

            <button
              onClick={() => navigate(editPath)}
              className="text-lg flex gap-2 justify-center items-center font-semibold text-white rounded-full bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] py-2 w-2/3"
            >
              ویرایش کارت ویزیت
            </button>
          </div>
        </>
      </DialogContent>
    </Dialog>
  );
};

export default AdminCardInfoModal;
