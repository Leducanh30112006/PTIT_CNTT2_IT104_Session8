function flatten<T>(arr: any[]): T[] {
  return arr.reduce<T[]>((acc, curr) => {
    if (Array.isArray(curr)) {
      return [...acc, ...flatten<T>(curr)];
    }
    return [...acc, curr];
  }, []);
}

console.log(flatten<number>([1, [2, [3, 4], 5], 6]));
