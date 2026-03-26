import React, { useState, useRef, useEffect, DependencyList } from 'react';
import 'react-image-crop/dist/ReactCrop.css';
import ReactCrop, {
  centerCrop,
  makeAspectCrop,
  Crop,
  PixelCrop,
} from 'react-image-crop';
import { canvasPreview } from './canvasPreview';
import { toast } from 'react-hot-toast';
import { Modal } from '../ui/modal';
import { Button } from '../ui/button';
import { BeatLoader } from 'react-spinners';

const useDebounceEffect = (
  fn: () => void,
  waitTime: number,
  deps: DependencyList,
) => {
  useEffect(() => {
    const t = setTimeout(() => {
      // eslint-disable-next-line prefer-spread
      fn.apply(undefined, deps as []);
    }, waitTime);
    return () => {
      clearTimeout(t);
    };
  }, deps);
};
const centerAspectCrop = (
  mediaWidth: number,
  mediaHeight: number,
  aspect: number,
) => {
  return centerCrop(
    makeAspectCrop(
      {
        unit: '%',
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight,
    ),
    mediaWidth,
    mediaHeight,
  );
};

const rotate = 0;
const scale = 1;
const aspect = 1;

interface Props {
  selectedFileForCrop: File;
  setSelectedFileForCrop: React.Dispatch<
    React.SetStateAction<File | undefined>
  >;
  onSubmit: (file: File) => void;
  isLoading?: boolean;
}
export default function ImageCropperModal({
  selectedFileForCrop,
  setSelectedFileForCrop,
  onSubmit,
  isLoading,
}: Props) {
  const [imgSrc, setImgSrc] = useState('');
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const blobUrlRef = useRef('');
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    if (aspect) {
      const { width, height } = e.currentTarget;
      setCrop(centerAspectCrop(width, height, aspect));
    }
  };
  const onSubmitCrop = async () => {
    const image = imgRef.current;
    const previewCanvas = previewCanvasRef.current;
    if (!image || !previewCanvas || !completedCrop) {
      return toast.error('خطا در برش تصویر');
    }
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    const offscreen = new OffscreenCanvas(
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
    );
    const ctx = offscreen.getContext('2d');
    if (!ctx) {
      return toast.error('خطا در تبدیل تصویر 2 بعدی');
    }
    ctx.drawImage(
      previewCanvas,
      0,
      0,
      previewCanvas.width,
      previewCanvas.height,
      0,
      0,
      offscreen.width,
      offscreen.height,
    );
    const blob = await offscreen.convertToBlob({
      type: 'image/jpeg',
      quality: 0.8,
    });
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
    }
    const fileName = 'cropped_' + selectedFileForCrop.name;
    const file = new File([blob], fileName, { type: blob.type });
    onSubmit(file);
  };
  useDebounceEffect(
    async () => {
      if (
        completedCrop?.width &&
        completedCrop?.height &&
        imgRef.current &&
        previewCanvasRef.current
      ) {
        canvasPreview(
          imgRef.current,
          previewCanvasRef.current,
          completedCrop,
          scale,
          rotate,
        );
      }
    },
    100,
    [completedCrop, scale, rotate],
  );
  useEffect(() => {
    if (selectedFileForCrop) {
      const reader = new FileReader();
      reader.onload = () => setImgSrc(reader.result?.toString() || '');
      reader.readAsDataURL(selectedFileForCrop);
    }
  }, [selectedFileForCrop]);

  return (
    <Modal
      title="برش تصویر"
      size="sm"
      isOpen={true}
      onClose={() => setSelectedFileForCrop(undefined)}
      footer={
        completedCrop ? (
          <div className="flex items-center justify-end gap-5">
            <canvas ref={previewCanvasRef} className="hidden" />
            <Button
              variant="outline"
              onClick={() => setSelectedFileForCrop(undefined)}
            >
              لغو
            </Button>
            <Button
              onClick={onSubmitCrop}
              className="px-16"
              isLoading={isLoading}
            >
              آپلود
            </Button>
          </div>
        ) : undefined
      }
    >
      <div className="flex flex-col max-h-[60vh] overflow-auto py-3 px-5 items-center justify-center">
        {imgSrc ? (
          <ReactCrop
            crop={crop}
            onChange={(_, percentCrop) => setCrop(percentCrop)}
            onComplete={(c) => setCompletedCrop(c)}
            aspect={aspect}
            minWidth={100}
            minHeight={100}
            circularCrop
            className="w-full"
          >
            <img
              ref={imgRef}
              className="w-full h-auto"
              alt="Crop Me"
              src={imgSrc}
              style={{ transform: `scale(${scale}) rotate(${rotate}deg)` }}
              onLoad={onImageLoad}
            />
          </ReactCrop>
        ) : (
          <div className="w-full h-72 flex items-center justify-center">
            <BeatLoader />
          </div>
        )}
      </div>
    </Modal>
  );
}
