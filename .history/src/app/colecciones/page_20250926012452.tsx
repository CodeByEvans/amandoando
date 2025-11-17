import { useCategories } from "@/src/hooks/useCategories";

export default function CategoriasPage() {
  const { data: categories, isLoading, isError } = useCategories();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error</div>;
  }

  return <></>;
}
