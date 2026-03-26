import { useGetEntranceAds } from '@appointment/services/Advertisement';
import { Modal } from '@/components/ui/modal';
import useLocalStorage from 'use-local-storage';
import { Button } from '@/components/ui/button';
import { XIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AdsModal() {
  const navigate = useNavigate();
  const [lastSeenAdId, setLastSeenAdId] = useLocalStorage<string | undefined>(
    'last_seen_ad_id',
    undefined,
  );
  const { data, isLoading, isError } = useGetEntranceAds();
  const onCloseHandler = () => {
    setLastSeenAdId(data?.id.toString());
  };
  const onNavigateToLink = (link: string) => {
    if (link.includes(location.origin)) {
      // is internal link
      // so we can navigate
      const path = link.replace(location.origin, '');
      navigate(path);
    } else {
      location.href = link;
    }
  };

  if (
    isLoading ||
    isError ||
    !data ||
    !data.id ||
    !data.photo ||
    lastSeenAdId === data?.id?.toString()
  )
    return null;
  return (
    <Modal
      size="sm"
      isOpen={true}
      className="bg-transparent border-transparent min-h-44"
      onClose={onCloseHandler}
    >
      <Button
        className="absolute z-10 end-1 top-1 size-12 rounded-full"
        onClick={(e) => {
          e.stopPropagation();
          onCloseHandler();
        }}
      >
        <XIcon className="!size-5" />
      </Button>
      <div
        className="size-full"
        onClick={() => {
          onCloseHandler();
          setTimeout(() => {
            if (data.link) onNavigateToLink(data.link);
          }, 0);
        }}
      >
        <img src={data.photo} className="size-full" alt="ads" />
      </div>
    </Modal>
  );
}
