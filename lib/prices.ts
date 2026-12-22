export function discounted(price: number, percent: number) {
  return Math.round((price * (100 - percent)) / 100);
}
