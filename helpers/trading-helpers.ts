export const PRICE_MIN = 25000;
export const PRICE_MAX = 100000;

function formatPriceForUI(priceString: string): string {
  const parts = priceString.split(".");
  const integerPart = parts[0];
  const fractionalPart = parts[1] || "";

  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  return formattedInteger + (fractionalPart ? `.${fractionalPart}` : "");
}

export function generateRandomPrice(
  min: number,
  max: number
): { price: string; formattedPrice: string } {
  const randomNumber = Math.random() * (max - min) + min;

  const decimalShifter = Math.pow(10, 2);
  const roundedNumber =
    Math.round(randomNumber * decimalShifter) / decimalShifter;

  const price = parseFloat(roundedNumber.toFixed(4)).toString();

  const formattedPrice = formatPriceForUI(price);

  return {
    price: price,
    formattedPrice: formattedPrice,
  };
}

export function getRandomInt(min: number, max: number): number {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
