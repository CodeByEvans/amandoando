import React from "react";
import ProductPageContent from "@/src/components/ProductPage/ProductPageContent";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export default async function ProductPageSSR({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div className="min-h-screen bg-white">
      <ProductPageContent slug={slug} />
    </div>
  );
}
