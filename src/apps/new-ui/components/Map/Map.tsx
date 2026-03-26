// LocationPicker Component - اصلاح شده
import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import type { LatLngExpression, LeafletMouseEvent } from "leaflet";
import axios from "axios";

// تعریف نوع Props
interface LocationMarkerProps {
  setCity: React.Dispatch<React.SetStateAction<string>>;
  setProvince: React.Dispatch<React.SetStateAction<string>>;
}

interface LocationPickerProps {
  province: string;
  setProvince: React.Dispatch<React.SetStateAction<string>>;
  city: string;
  setCity: React.Dispatch<React.SetStateAction<string>>;
}

function LocationMarker({ setCity, setProvince }: LocationMarkerProps) {
  const [position, setPosition] = useState<LatLngExpression | null>(null);

  useMapEvents({
    click: async (e: LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      setPosition([lat, lng]);

      try {
        const res = await axios.get(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=fa`
        );

        const address = res.data.address as {
          city?: string;
          town?: string;
          village?: string;
          state?: string;
          county?: string;
        };

        // استخراج نام شهر
        const cityName =
          address.city ||
          address.town ||
          address.village ||
          address.county ||
          "";
        // استخراج نام استان
        const provinceName = address.state || "";

        // حذف پیشوندهای احتمالی
        const cleanCity = cityName.replace(/^(شهرستان|دهستان|بخش|شهر)\s*/g, "");
        const cleanProvince = provinceName.replace(/^استان\s*/g, "");

        console.log("استان یافت شده:", cleanProvince);
        console.log("شهر یافت شده:", cleanCity);

        setCity(cleanCity);
        setProvince(cleanProvince);
      } catch (err) {
        console.error("Error fetching location:", err);
      }
    },
  });

  return position === null ? null : <Marker position={position}></Marker>;
}

export default function LocationPicker({
  province,
  setProvince,
  city,
  setCity,
}: LocationPickerProps) {
  console.log(province, city);
  return (
    <div>
      <MapContainer
        center={[32.4279, 53.688]}
        zoom={5}
        className="leaflet-container"
        style={{ height: "400px", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="http://osm.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker setCity={setCity} setProvince={setProvince} />
      </MapContainer>
    </div>
  );
}
