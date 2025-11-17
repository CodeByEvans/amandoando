// src/components/EmblaCarouselThumbsButton.tsx (Thumb component)
import React from "react";
import Image from "next/image";

type PropType = {
  selected: boolean;
  onClick: () => void;
  imageUrl: string;
  altText: string;
};

export const Thumb: React.FC<PropType> = (props) => {
  const { selected, onClick, imageUrl, altText } = props;

  return (
    <div
      className={`embla-thumbs__slide relative w-20 h-20 bg-white rounded-lg overflow-hidden shadow-md cursor-pointer transition-all duration-200 ${
        selected
          ? "shadow-xl ring-2 ring-pink-500 border-2 border-white"
          : "hover:shadow-lg"
      }`}
    >
      <button
        onClick={onClick}
        className="embla-thumbs__slide__button p-0 w-full h-full block"
        type="button"
      >
        <Image
          // Cloudinary: Optimizamos las miniaturas (80x80)
          src={`${imageUrl}?w=80&h=80&c_thumb&f_auto&q_auto:low`}
          alt={altText}
          width={80}
          height={80}
          className="embla-thumbs__slide__img object-cover w-full h-full"
        />
      </button>
    </div>
  );
};
