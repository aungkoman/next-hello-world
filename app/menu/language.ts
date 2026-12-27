import { createContext, useContext } from "react";

export const Myanmar = createContext(false);

const optionNames: Record<string, string> = {
  small: "အသေး",
  medium: "အလတ်",
  large: "အကြီး",
  pan: "အထူ",
  thin: "အပါး",
  "thin crust": "အပါး",
  cheese: "ချိစ်",
  "cheese crust": "ချိစ်အနားသား",
  regular: "ပုံမှန်",
  pitcher: "တစ်ကရား",
};

export function useLanguage() {
  const my = useContext(Myanmar);
  const t = (en: string, translation: string) => (my && translation ? translation : en);
  return {
    my,
    t,
    name: (item: { name: string; nameMy: string }) => t(item.name, item.nameMy),
    option: (value: string) => t(value, optionNames[value.toLowerCase()]),
    money: (kyat: number) => kyat.toLocaleString("en-US") + t(" Ks", " ကျပ်"),
  };
}
