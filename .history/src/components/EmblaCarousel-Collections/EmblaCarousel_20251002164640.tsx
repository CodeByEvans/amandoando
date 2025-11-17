import React from "react";
import { EmblaOptionsType } from "embla-carousel";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from "./EmblaCarouselArrowButtons";
import useEmblaCarousel from "embla-carousel-react";
import { Card, CardContent } from "@/src/components/ui/card";
import Image from "next/image";
import Link from "next/link";

type Category = {
  id: string;
  slug: string;
  name: string;
  image?: string;
  itemsCount: string | number;
};

type PropType = {
  categories: Category[];
  options?: EmblaOptionsType;
};

const EmblaCarouselCollections: React.FC<PropType> = (props) => {
  const { categories, options } = props;
  const [emblaRef, emblaApi] = useEmblaCarousel(options);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  return (
    <section className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {categories.map((category) => (
            <div className="embla__slide" key={category.id}>
              <Link
                href={`/colecciones/${category.slug}`}
                className="block h-full"
              >
                <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 overflow-hidden h-96 relative">
                  {category.image && (
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <CardContent className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-1">{category.name}</h3>
                    <p className="text-white/90 text-sm">
                      {category.itemsCount}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="embla__controls">
        <div className="embla__buttons">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>
      </div>
    </section>
  );
};

export default EmblaCarouselCollections;
