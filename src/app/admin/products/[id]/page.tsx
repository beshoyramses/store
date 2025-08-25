import ProductForm from "@/components/admin/product-form";
import { getProductById, updateProduct } from "@/lib/actions/product.actions";

export const metadata = {
  title: "Product Details",
};

const page = async (props: { params: Promise<{ id: string }> }) => {
  const productId = await props.params.then((params) => params.id);
  const product = await getProductById(productId);

  return <div className="space-y-8 max-w-5xl mx-auto">
    <h1 className="h2-bold">Product Details</h1>
      
    <ProductForm type="Update" product={product} productId={product?.id}/>
  </div>;
};

export default page;
