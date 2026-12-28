import { createContext, useContext } from "react";

export const Myanmar = createContext(false);

const optionNames: Record<string, string> = {
  small: "အသေး",
  medium: "အလတ်",
  large: "အကြီး",
  pan: "အထူ",
  "pan crust": "အထူ",
  thin: "အပါး",
  "thin crust": "အပါး",
  cheese: "ချိစ်",
  "cheese crust": "ချိစ်အနားသား",
  "extra cheesy sausage bites": "ချိစ်အပိုနဲ့ အသားချောင်းအတုံးလေးများ",
  "extreme cheese crust": "ချိစ်အပြည့် အနားသား",
  "extreme sausage & cheese crust": "အသားချောင်းနဲ့ ချိစ်အပြည့် အနားသား",
  "4 pcs": "၄ ခု",
  "6 pcs": "၆ ခု",
  "10 pcs": "၁၀ ခု",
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
