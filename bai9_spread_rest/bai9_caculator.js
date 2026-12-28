const calculate = (operation, ...numbers) => {
  if (numbers.length === 0) {
    return 0;
  }

  const operator = {
    sum: (nums) => numbers.reduce((total, n) => total + n, 0),
    max: (nums) => Math.max(...nums),
    avg: (nums) => numbers.reduce((total, n) => total + n, 0) / nums.length,
  };

  const fn = operator[operation];
  if (!fn) throw new Error(`Phep tinh khong duoc ho tro`);
  return fn(numbers);
};

console.log(calculate("sum", 1, 2, 3));
console.log(calculate("max", 5, 12, 8));
console.log(calculate("avg", 2, 4, 6, 8));
// calculate("sum");
