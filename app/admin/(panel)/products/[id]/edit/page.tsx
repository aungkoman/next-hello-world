import { ProductForm } from "../../form";

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  return <ProductForm itemId={(await params).id} />;
}
