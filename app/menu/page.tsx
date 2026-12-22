import { cookies } from "next/headers";
import { getMenu } from "@/lib/menu";
import Menu from "./Menu";

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const [data, jar] = await Promise.all([getMenu(), cookies()]);
  return <Menu {...data} myanmar={jar.get("menu-language")?.value === "my"} />;
}
