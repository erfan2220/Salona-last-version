import { FC, MutableRefObject, useState } from 'react';
import { MapContainer, TileLayer, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import locationIcon from '@card/assets/images/location.svg';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { LocateFixedIcon } from 'lucide-react';

type CenterMarkerProps = {
  position: L.LatLng;
};

const CenterMarker: FC<CenterMarkerProps> = () => {
  return (
    <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[400]">
      <img src={locationIcon} alt="marker" className="size-10" />
    </div>
  );
};

type Props = {
  mapRef: MutableRefObject<L.Map | null> | undefined;
  selectedPosition: L.LatLng;
  setSelectedPosition: (latLng: L.LatLng) => void;
};

export const LocationPicker = ({
  mapRef,
  selectedPosition,
  setSelectedPosition,
}: Props) => {
  const UpdateCenter: FC = () => {
    const map = useMap();
    useMapEvents({
      moveend: () => {
        setSelectedPosition(map.getCenter());
      },
    });
    return null;
  };

  const [currentLocLoading, setCurrentLocLoading] = useState(false);
  const findCurrentLocationHandler = () => {
    setCurrentLocLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const newLatLng = L.latLng(latitude, longitude);
          setSelectedPosition(newLatLng);
          if (mapRef && 'current' in mapRef && mapRef.current) {
            mapRef.current.setView(newLatLng, 18);
          }
        },
        () => {
          toast.error('خطا در دریافت موقعیت مکانی فعلی.');
        },
      );
    } else {
      toast.error(
        'دریافت موقعیت مکانی فعلی برای این نسخه از مرورگر شما امکان پذیر نیست.',
      );
    }
    setTimeout(() => setCurrentLocLoading(false), 0);
  };

  return (
    <div className="relative z-[5]">
      <MapContainer
        ref={mapRef}
        center={selectedPosition}
        zoom={13}
        className="w-full h-96 z-1 rounded-lg"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <UpdateCenter />
        <Button
          // size="icon"
          isLoading={currentLocLoading}
          onClick={findCurrentLocationHandler}
          className="absolute bottom-3 start-3 z-[400] rounded-full bg-white font-vazirmatn text-[#2D0A48] font-semibold  hover:text-white"
        >
          <LocateFixedIcon color='#AA00FF' className="!size-7" />
          موقیت‌یابی خودکار
        </Button>
      </MapContainer>
      <CenterMarker position={selectedPosition} />
    </div>
  );
};
