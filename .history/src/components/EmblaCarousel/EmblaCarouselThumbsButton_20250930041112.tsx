import Image from "next/image";
import React from "react";

type PropType = {
  selected: boolean;
  index: number;
  onClick: () => void;
  imageUrl: string;
};

export const Thumb: React.FC<PropType> = (props) => {
  const { selected, index, onClick } = props;

  return (
    <div
      className={"embla-thumbs__slide".concat(
        selected ? " embla-thumbs__slide--selected" : ""
      )}
    >
      <button
        onClick={onClick}
        type="button"
        className="embla-thumbs__slide__button"
      >
        <Image
          src={props.imageUrl}
          alt={`Miniatura ${index + 1}`}
          width={100}
          height={100}
          className="embla-thumbs__slide__image"
        />
      </button>
    </div>
  );
};
