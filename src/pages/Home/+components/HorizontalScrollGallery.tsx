// interface scrollpageProps {
//     image1: string;
//     image2:  string;
//     image3: string;
//     image4:  string;
// }

interface ScrollPageProps {
    background: string;
}

interface HorizontalScrollGalleryProps {
    items: ScrollPageProps[];
}

const HorizontalScrollGallery = ({ items }: HorizontalScrollGalleryProps) => {
  return (
    <div className="w-full overflow-hidden mr-3 ml-3">
      <div className="flex gap-4 overflow-x-auto py-4 scrollbar-hide">
      {items.map((item) =>
      <div className="flex-shrink-0">
          <img 
            src={item.background}
            alt="First image description"
            className="h-40 w-auto rounded-[15px] object-cover"
          />
        </div>
      )}
      </div>
    </div>
  );
};

export default HorizontalScrollGallery;