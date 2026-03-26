import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import locationIcon from '@card/assets/images/location.svg';
import { Button } from '@/components/ui/button';
import { RouteIcon } from 'lucide-react';

const customIcon = L.icon({
  iconUrl: locationIcon,
  iconSize: [40, 40],
  iconAnchor: [16, 40],
  popupAnchor: [0, -40],
});

type Props = {
  selectedPosition: [number, number];
};

export const StaticMap = ({ selectedPosition }: Props) => {
  const googleMapsRoutingHandler = () => {
    const url = `https://www.google.com/maps?q=${selectedPosition[0]},${selectedPosition[1]}`;
    window.open(url, '_blank');
  };
  return (
    <div className="flex flex-col size-full gap-3">
      <MapContainer
        center={selectedPosition}
        zoom={13}
        className="flex-1 w-full"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          // attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={selectedPosition} icon={customIcon}></Marker>
      </MapContainer>
      <Button
        className="w-full mx-auto"
        onClick={() => googleMapsRoutingHandler()}
      >
        <RouteIcon />
        مسیریابی
      </Button>
    </div>
  );
};

export default StaticMap;
