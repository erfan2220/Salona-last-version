import React from 'react';

interface OverlayImageWithIconsProps {
  mainImage: string;
  icons: {
    icon: string;
    alt: string;
    onClick?: () => void;
  }[];
}

const OverlayImageWithIcons: React.FC<OverlayImageWithIconsProps> = ({ 
  mainImage, 
  icons 
}) => {
  return (
    <div className="relative">
      <img 
        src={mainImage} 
        alt="Main background" 
        className="w-[390px] h-[247px]"
      />
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-white/100 to-transparent" />
      <div className="absolute flex items-center justify-center gap-10 p-2 top-2 right-10">
        {icons.map((item) => (
            <img 
              src={item.icon} 
              alt={item.alt}
              className="w-11"
            />
        ))}
      </div>
    </div>
  );
};

export default OverlayImageWithIcons;