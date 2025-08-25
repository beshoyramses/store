import ProductCarsousel from "@/components/shared/products/product-carousel";
import ProductList from "@/components/shared/products/product-list";
import {
  getLatestProducts,
  getFeaturedProducts,
} from "@/lib/actions/product.actions";

export default async function Home() {
  const latestProudcts = await getLatestProducts();
  const featuredProducts = await getFeaturedProducts();
  return (
    <>
      {featuredProducts.length != 0 && (
        <ProductCarsousel data={featuredProducts} />
      )}

      <ProductList data={latestProudcts} title="Newest Arrival" limit={4} />
    </>
  );
}
