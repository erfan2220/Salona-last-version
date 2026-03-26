interface ScrollPageProps {
    description: string;
    background: string;
    width?: number;  
    height?: number;
}

interface HorizontalScrollAdGalleryProps {
    items: ScrollPageProps[];
}

const HorizontalScrollAdGallery = ({ items }: HorizontalScrollAdGalleryProps) => {
  return (
    <div className="w-full overflow-hidden mt-0 mr-2">
      <div className="flex gap-2 overflow-x-auto py-4 scrollbar-hide">
        {items.map((item, index) => {
          const width = item.width ?? 358;
          const height = item.height ?? 141;

          return (
            <div
              key={index}
              className="relative flex-shrink-0"
              style={{ width, height }}
            >
              <img
                src={item.background}
                alt="Advertisement"
                className="w-full h-full rounded-[30px] object-cover"
              />
              <p className="absolute inset-0 flex items-center justify-center text-black font-bold text-lg rounded-[30px]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};


export default HorizontalScrollAdGallery;