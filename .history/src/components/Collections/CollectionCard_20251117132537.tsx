import { Category } from "@/src/types/category";
import Image from "next/image";
import Link from "next/link";

interface CategoryCardProps {
  category: Category;
}

export default function CollectionCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/colecciones/${category.slug}`}
      className="group relative block w-80 h-80 rounded-xl overflow-hidden shadow-lg"
    >
      <Image
        src={category.image}
        alt={category.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black bg-opacity-30 hover:bg-opacity-40 transition duration-300 flex flex-col justify-end p-4">
        <h2 className="text-white text-2xl font-bold drop-shadow-md">
          {category.name}
        </h2>
        <p className="text-white text-sm mt-1 drop-shadow-md">
          ¡Escribe, borra y vuelve a disfrutar!
        </p>
      </div>
    </Link>
  );
}
