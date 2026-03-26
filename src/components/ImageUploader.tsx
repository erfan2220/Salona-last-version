import { Avatar } from './ui/avatar';
import { CameraIcon, ImageIcon, Trash2Icon } from 'lucide-react';
import { Alert } from './ui/alert-dialog';
import { Skeleton } from './ui/skeleton';
import { BeatLoader } from 'react-spinners';
import { HoverTooltip } from './ui/tooltip';
import { Button } from './ui/button';
import { useId } from 'react';

type Props = {
  name?: string;
  label?: string;
  image?: string | null;
  onChange: (file: File) => void;
  onDelete: () => void;
  isLoading?: boolean;
  maxSizeInMB?: number;
  type?: 'profile' | 'custom';
};

const ImageUploader = ({
  name,
  label,
  image,
  onChange,
  onDelete,
  isLoading,
  maxSizeInMB,
  type = 'profile',
}: Props) => {
  const componentId = useId();
  const onFileChange = ({
    target,
  }: React.ChangeEvent<HTMLInputElement>): void => {
    if (target.files && target.files.length > 0) {
      const file = target.files[0];
      if (!maxSizeInMB) onChange(file);
      else {
        const AllowedMaxSize = maxSizeInMB * 1024 * 1024;
        if (file.size <= AllowedMaxSize) onChange(file);
        else
          Alert.fire({
            icon: 'error',
            text: `حجم تصویر بارگذاری شده باید کمتر از ${maxSizeInMB} مگابایت باشد.`,
          });
      }
    }
    target.value = '';
  };
  return (
    <div className="flex flex-col relative">
      {label ? <p className="mb-1">{label}</p> : <></>}
      {type === 'profile' ? (
        <div className="relative w-fit h-fit group rounded-full ">
          <Avatar
            name={name}
            src={image ?? ''}
            className={`border-[2px] border-[#AA00FF] size-32 text-xl ${
              isLoading ? 'opacity-5' : ''
            }`}
          />
          {isLoading ? (
            <Skeleton className="size-full absolute top-0 end-0 rounded-full flex items-center justify-center">
              <BeatLoader color="white" size={11} />
            </Skeleton>
          ) : image && !image.includes('default_profile_picture') ? (
            <div className="absolute -left-2 bottom-2 flex gap-3">
              <HoverTooltip label="حذف تصویر">
                <Button
                  onClick={() => onDelete()}
                  className="size-9 rounded-full bg-red-50"
                  variant="ghost"
                >
                  <Trash2Icon className="text-red-600" />
                </Button>
              </HoverTooltip>
            </div>
          ) : (
            <label
              htmlFor={`file_selector_input_${componentId}`}
              className="absolute w-full h-full bg-black/60 rounded-full top-0 end-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
            >
              <CameraIcon className="text-3xl" />
              <input
                type="file"
                accept=".png, .jpg, .jpeg"
                id={`file_selector_input_${componentId}`}
                className="hidden"
                onChange={onFileChange}
              />
            </label>
          )}
        </div>
      ) : (
        <div className="relative bg-primary/10 border border-gray-300 shadow-sm w-full aspect-[2/1] group p-1 rounded-lg max-h-52">
          {image ? (
            <img
              src={image}
              className={`size-full text-xl rounded-lg object-cover ${
                isLoading ? 'opacity-5' : ''
              }`}
            />
          ) : (
            <ImageIcon className="size-20 absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 opacity-30" />
          )}
          {isLoading ? (
            <Skeleton className="size-full absolute top-0 end-0 rounded-full flex items-center justify-center">
              <BeatLoader color="white" size={11} />
            </Skeleton>
          ) : image && !image.includes('default_profile_picture') ? (
            <div className="absolute -left-2 bottom-2 flex gap-3">
              <HoverTooltip label="حذف تصویر">
                <Button
                  onClick={() => onDelete()}
                  className="size-9 rounded-full bg-red-50"
                  variant="ghost"
                >
                  <Trash2Icon className="text-red-600" />
                </Button>
              </HoverTooltip>
            </div>
          ) : (
            <label
              htmlFor={`file_selector_input_${componentId}`}
              className="absolute w-full h-full rounded-lg bg-black/60 top-0 end-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
            >
              <ImageIcon className="text-3xl" />
              <input
                type="file"
                accept=".png, .jpg, .jpeg"
                id={`file_selector_input_${componentId}`}
                className="hidden"
                onChange={onFileChange}
              />
            </label>
          )}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
