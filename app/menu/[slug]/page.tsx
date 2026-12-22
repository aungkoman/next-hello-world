import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { getMenu } from "@/lib/menu";
import Menu from "../Menu";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const [data, jar, { slug }] = await Promise.all([getMenu(), cookies(), params]);
  if (!data.categories.some((category) => category.products.some((product) => product.slug === slug))) {
    notFound();
  }
  return <Menu {...data} myanmar={jar.get("menu-language")?.value === "my"} />;
}
