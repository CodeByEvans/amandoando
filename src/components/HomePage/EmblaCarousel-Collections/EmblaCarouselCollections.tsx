import React from "react";
import { EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from "./EmblaCarouselArrowButtons";
import { Card, CardContent } from "@/src/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Category } from "@/src/types/category";
import "./embla.css";

type PropType = {
  categories: Category[];
  options?: EmblaOptionsType;
};

const CollectionsSection: React.FC<PropType> = ({ categories, options }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(options);
  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  return (
    <section className="py-16 bg-[#e7f3f9]">
      <div className="container mx-auto px-4 w-[90%]">
        <div className="flex gap-12">
          {/* Texto introductorio */}
          <div className="w-[30%] p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-normal">Descubre</h3>
              <div className="py-4">
                <p className="font-bold text-5xl">
                  Las colecciones más populares
                </p>
              </div>
              <p>Diseños únicos y originales de AmandoAndo para bendecir.</p>
            </div>

            {/* Botones de navegación */}
            <div className="mt-8 embla__controls">
              <div className="embla__buttons flex gap-4">
                <PrevButton
                  onClick={onPrevButtonClick}
                  disabled={prevBtnDisabled}
                />
                <NextButton
                  onClick={onNextButtonClick}
                  disabled={nextBtnDisabled}
                />
              </div>
            </div>
          </div>

          {/* Carrusel */}
          <div className="w-2/3 embla">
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
                          <h3 className="text-2xl font-bold mb-1">
                            {category.name}
                          </h3>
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
