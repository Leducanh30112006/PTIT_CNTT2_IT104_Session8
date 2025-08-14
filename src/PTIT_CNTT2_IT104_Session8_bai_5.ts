function findFirstDivisibleByTwo<T extends number>(arr: T[]): T | undefined {
  return arr.find((item) => item % 2 === 0);
}
const numbers = [1, 3, 5, 8, 11];
const result = findFirstDivisibleByTwo(numbers);
console.log(result);
