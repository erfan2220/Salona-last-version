import React from 'react';

interface SideBySideImagesProps {
  mainImage: string; 
  overlayImage: string;
}

const LayeredImages: React.FC<SideBySideImagesProps> = ({
  mainImage , overlayImage
}) => {
  return (
    <div className="relative">
      <img 
        src={mainImage} 
        alt="Main content" 
        className="rounded-[20px] mr-2 "
      />
      
      <div 
        className={`absolute left-0 bottom-0`}
      >
        <img
          src={overlayImage}
          alt="Secondary content"
          className="w-[150px]"
        />
      </div>
    </div>
  );
};

export default LayeredImages;