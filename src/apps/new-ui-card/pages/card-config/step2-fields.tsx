import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UseFormReturn } from "react-hook-form";
import { LocationPicker } from "@card/components/Map/LocationPicker";
import { Select, SelectItem } from "@/components/ui/select";
import provinces from "@card/data/provice-city/provinces.json";
import cities from "@card/data/provice-city/cities.json";
import type { ICardDTO } from "@card/utils/types";
import { useParams } from "react-router-dom";
import ImageUploader from "@/components/ImageUploader";
import ImageCropperModal from "@/components/ImageCropperModal";
import { BanksData } from "@card/data/banks-data";
import { numberOnInputHandler } from "@/utils/fa-to-en-numbers";
import { MOBILE_REGEX_PATTERN, PHONE_REGEX_PATTERN } from "@/utils/constants";
import { artistCardsNames, salonCardsNames } from "@card/data/card-names";
import PhysicalCardSelector from "./+components/PhysicalCardSelector";
import emptyTick from "../../../new-ui/assets/appointment/emptyTick.svg";
import tick from "../../../new-ui/assets/appointment/tick.svg";

type Props = {
  isArtistMode: boolean;
  useFormValues: UseFormReturn<ICardDTO, unknown, undefined>;
};

const Step2Fields = ({ isArtistMode, useFormValues }: Props) => {
  const [isChecked, setIsChecked] = useState(false);
  const mapRef = useRef<L.Map>(null);
  const { cardId = "" } = useParams();
  const [profilePhotoTemp, setProfilePhotoTemp] = useState<File>();
  const {
    control,
    watch,
    register,
    setValue,
    resetField,
    formState: { errors },
  } = useFormValues;
  const selectedProviceId: number = useMemo(() => {
    const fp = provinces.find((p) => p.name === watch("province"));
    if (fp) return fp.id;
    return 0;
  }, [watch("province")]);
  useEffect(() => {
    if (selectedProviceId) {
      const fc = cities.find(
        (c) => c.name === watch("city") && c.province_id === selectedProviceId
      );
      if (fc?.latitude && fc?.latitude && mapRef.current) {
        setValue("latitude", fc.latitude);
        setValue("longitude", fc.longitude);
        mapRef.current.setView(
          new L.LatLng(fc.latitude, fc.longitude),
          13 // mapRef.current.getZoom(),
        );
      }
    }
  }, [selectedProviceId, watch("city")]);
  const profile_photo = watch("profile_photo");
  const profile_banner = watch("profile_banner");
  //==============================================
  const noBannerCards = useMemo(
    () =>
      isArtistMode
        ? artistCardsNames.filter((c) => c.noBanner).map((c) => c.id)
        : salonCardsNames.filter((c) => c.noBanner).map((c) => c.id),
    [isArtistMode]
  );

  return (
    <div className="container mx-auto flex flex-col gap-6 mb-28">
      <fieldset className="w-full border shadow-sm px-3 pt-10 pb-5 rounded-md">
        <legend className="text-lg font-bold bg-white px-10">
          اطلاعات فردی
        </legend>
        <div className="flex flex-col gap-4">
          {cardId ? (
            isArtistMode ? (
              <Input
                label="نام و نام خانوادگی"
                {...register("name")}
                error={errors.name}
              />
            ) : (
              <Input
                label="نام و نام خانوادگی مدیریت سالن"
                {...register("name_admin")}
                error={errors.name_admin}
              />
            )
          ) : (
            <></>
          )}
          {isArtistMode ? (
            <Input
              required
              placeholder="نام سالن"
              {...register("name_work", {
                required: true,
                maxLength: {
                  value: 25,
                  message: "حداکثر تعداد کاراکتر مجاز 25 حرف میباشد",
                },
              })}
              error={errors.name_work}
            />
          ) : (
            <Input
              required
              placeholder="نام سالن"
              {...register("name", {
                required: true,
                maxLength: {
                  value: 25,
                  message: "حداکثر تعداد کاراکتر مجاز 25 حرف میباشد",
                },
              })}
              error={errors.name}
            />
          )}
          <Input
            placeholder="شماره تلفن ثابت (به همراه کد)"
            // type="number"
            inputMode="tel"
            {...register("phone", {
              validate: (value) => {
                if (!value) return true;
                return PHONE_REGEX_PATTERN.test(value);
              },
              minLength: 11,
              maxLength: 11,
            })}
            error={errors.phone}
            onInput={numberOnInputHandler}
          />
          <Input
            placeholder="شماره کارت"
            // type="number"
            inputMode="numeric"
            {...register("bank_card_number", {
              minLength: {
                value: 16,
                message:
                  "تعداد کاراکترهای کارت بانکی می‌بایست 16 و بدون فاصله باشد.",
              },
              maxLength: {
                value: 16,
                message:
                  "تعداد کاراکترهای کارت بانکی می‌بایست 16 و بدون فاصله باشد.",
              },
              validate: (value) => {
                if (!value) return true;
                const isNumeric = /^[0-9]+$/.test(value);
                if (!isNumeric) return "شماره کارت بانکی وارد شده صحیح نیست.";
                const code = value.toString().slice(0, 6);
                const findBank = BanksData.find((bank) => bank.code === code);
                if (findBank) return true;
                return "شماره کارت بانکی وارد شده صحیح نیست.";
              },
            })}
            error={errors.bank_card_number}
            onInput={numberOnInputHandler}
          />
          <Textarea
            className="col-span-2"
            {...register("introduction", {
              maxLength: {
                value: 200,
                message: "حداکثر تعداد کاراکتر مجاز 200 حرف میباشد",
              },
            })}
            placeholder="متن معرفی (حداکثر 200 حرف)"
            rows={6}
            error={errors.introduction}
          />
        </div>
      </fieldset>
      <fieldset className="w-full border shadow-sm px-3 pt-10 pb-5 rounded-md">
        <legend className="text-lg font-bold bg-white px-10">کارت ویزیت</legend>
        <div className="flex flex-col gap-5">
          <div
            onClick={() => setIsChecked(!isChecked)}
            className="px-4 flex items-center gap-2"
          >
            {isChecked ? (
              <img src={tick} alt="tick" />
            ) : (
              <img src={emptyTick} alt="emptyTick" />
            )}
            <p className="text-[#76558F] font-medium">
              میخواهم کارت ویزیت فیزیکی نیز داشته باشم
            </p>
          </div>
          {isChecked && (
            <PhysicalCardSelector
              value={watch("physycal_card_type")}
              onChange={(v) => setValue("physycal_card_type", v)}
            />
          )}
          <ImageUploader
            label="تصویر پروفایل"
            image={
              typeof profile_photo === "string"
                ? profile_photo && profile_photo !== "default"
                  ? `${import.meta.env.VITE_CARD_API_URL}/${profile_photo}`
                  : ""
                : URL.createObjectURL(profile_photo)
            }
            onChange={setProfilePhotoTemp}
            onDelete={() => setValue("profile_photo", "")}
            // maxSizeInMB={4}
          />
          {profilePhotoTemp && (
            <ImageCropperModal
              selectedFileForCrop={profilePhotoTemp}
              setSelectedFileForCrop={setProfilePhotoTemp}
              onSubmit={(file) => {
                setValue("profile_photo", file);
                setProfilePhotoTemp(undefined);
              }}
            />
          )}
          {!noBannerCards.includes(watch("type")) && (
            <div className="col-span-2">
              <ImageUploader
                label="تصویر بنر"
                type="custom"
                image={
                  typeof profile_banner === "string"
                    ? profile_banner && profile_banner !== "default"
                      ? `${import.meta.env.VITE_CARD_API_URL}/${profile_banner}`
                      : ""
                    : URL.createObjectURL(profile_banner)
                }
                onChange={(file) => setValue("profile_banner", file)}
                onDelete={() => setValue("profile_banner", "")}
                // maxSizeInMB={4}
              />
            </div>
          )}
        </div>
      </fieldset>
      <fieldset className="w-full border shadow-sm px-3 pt-10 pb-5 rounded-md">
        <legend className="text-lg font-bold bg-white px-10">
          آدرس و موقعیت مکانی
        </legend>
        <div className="flex flex-col  gap-4">
          <Select
            // label="استان"
            placeholder="استان"
            control={control}
            required
            name="province"
            rules={{ required: true }}
            error={errors.province}
            afterOnchange={() => {
              //Reset the city when the province changed
              resetField("city");
            }}
          >
            {provinces.map((province) => (
              <SelectItem key={province.id} value={province.name}>
                {province.name}
              </SelectItem>
            ))}
          </Select>
          <Select
            // label="شهر"
            placeholder="شهر"
            control={control}
            required
            name="city"
            rules={{ required: true }}
            disabled={!selectedProviceId}
            error={errors.city}
          >
            {cities
              .filter((city) => city.province_id === selectedProviceId)
              .map((city) => (
                <SelectItem key={city.id} value={city.name}>
                  {city.name}
                </SelectItem>
              ))}
          </Select>
          <div></div>
          <div className="flex flex-col col-span-2 gap-2">
            {/* <label>انتخاب موقعیت مکانی</label> */}
            <LocationPicker
              mapRef={mapRef}
              selectedPosition={
                new L.LatLng(watch("latitude"), watch("longitude"))
              }
              setSelectedPosition={(latLng: L.LatLng) => {
                setValue("latitude", latLng.lat);
                setValue("longitude", latLng.lng);
              }}
            />
          </div>
          <Textarea
            className="col-span-2"
            required
            {...register("address", {
              required: true,
              maxLength: {
                value: 200,
                message: "حداکثر تعداد کاراکتر مجاز 200 حرف میباشد",
              },
            })}
            // label="آدرس"
            placeholder="آدرس *"
            rows={6}
            error={errors.address}
          />
        </div>
      </fieldset>
      <fieldset className="w-full border shadow-sm px-3 pt-10 pb-5 rounded-md">
        <legend className="text-lg font-bold bg-white px-10">
          شبکه‌های اجتماعی
        </legend>
        <div className="flex flex-col gap-4">
          <Input
            // label="آیدی اینستاگرام"
            placeholder="شناسه اینستاگرام"
            {...register("instagram", {
              pattern: /^(?!.*\.\.)(?!.*\.$)[^\W][\w.]{0,29}$/,
            })}
            error={errors.instagram}
          />
          <Input
            // label="شناسه تلگرام"
            placeholder="شناسه تلگرام"
            {...register("telegram", { pattern: /^[a-zA-Z0-9_]{5,32}$/ })}
            error={errors.telegram}
          />
          <Input
            // label="شماره واتس‌اپ"
            placeholder="شماره واتس‌اپ"
            // type="number"
            inputMode="tel"
            {...register("whatsapp", {
              pattern: MOBILE_REGEX_PATTERN,
            })}
            error={errors.whatsapp}
            onInput={numberOnInputHandler}
          />
        </div>
      </fieldset>
    </div>
  );
};

export default Step2Fields;
