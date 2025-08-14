function reverseArray<T>(arr: T[]): T[] {
  return arr.slice().reverse();
}
reverseArray([1, 2, 3]);
reverseArray(["a", "b", "c"]);
