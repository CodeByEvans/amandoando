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
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <ProductPageContent slug={slug} />
    </div>
  );
}
