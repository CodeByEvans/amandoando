import React, { useState, useEffect, useCallback } from "react";
import { EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import { Thumb } from "./EmblaCarouselThumbsButton";
import Image from "next/image";

type PropType = {
  imageUrls: string[];
  options?: EmblaOptionsType;
};

const EmblaCarousel: React.FC<PropType> = (props) => {
  const { imageUrls, options } = props;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaMainRef, emblaMainApi] = useEmblaCarousel(options);
  const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
    containScroll: "keepSnaps",
    dragFree: true,
  });

  const onThumbClick = useCallback(
    (index: number) => {
      if (!emblaMainApi || !emblaThumbsApi) return;
      emblaMainApi.scrollTo(index);
    },
    [emblaMainApi, emblaThumbsApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaMainApi || !emblaThumbsApi) return;
    setSelectedIndex(emblaMainApi.selectedScrollSnap());
    emblaThumbsApi.scrollTo(emblaMainApi.selectedScrollSnap());
  }, [emblaMainApi, emblaThumbsApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaMainApi) return;
    onSelect();

    emblaMainApi.on("select", onSelect).on("reInit", onSelect);
  }, [emblaMainApi, onSelect]);

  return (
    <div className="embla">
      <div
        className="embla__viewport overflow-hidden relative"
        ref={emblaMainRef}
      >
        <div className="embla__container flex">
          {imageUrls.map((imageUrl, index) => (
            <div
              className="embla__slide relative aspect-square bg-white rounded-2xl overflow-hidden shadow-lg flex-shrink-0 w-full"
              key={index}
              style={{ minWidth: "100%" }}
            >
              <Image
                // Optimizaciones de Cloudinary para imagen principal
                src={`${imageUrl}?w=1200&f_auto&q_auto:good`}
                alt={`Imagen de Producto ${index + 1}`}
                fill
                priority={index === 0}
                className="object-cover"
              />
              {/* Aquí podrías añadir el Badge del producto si fuera necesario */}
            </div>
          ))}
        </div>
      </div>

      <div className="embla-thumbs">
        <div
          className="embla-thumbs__viewport flex gap-4 overflow-hidden"
          ref={emblaThumbsRef}
        >
          <div className="embla-thumbs__container flex">
            {imageUrls.map((imageUrl, index) => (
              <Thumb
                key={index}
                onClick={() => onThumbClick(index)}
                selected={index === selectedIndex}
                imageUrl={imageUrl}
                altText={`Miniatura ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmblaCarousel;
