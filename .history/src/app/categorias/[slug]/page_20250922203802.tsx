export default function CategoriaPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  return (
    <div>
      <h1>Categoria: {slug}</h1>
    </div>
  );
}
