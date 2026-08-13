function calculatePrice(pricePerHour: number, hours: number): number {
  return pricePerHour * hours;
}

const total = calculatePrice(5000, 3);

console.log(total);