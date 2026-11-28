const { divide, multiply } = require('./Calculator');

describe('Calculator', () => {
  test('divide 10 by 2 returns 5', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('divide 20 by 4 returns 5', () => {
    expect(divide(20, 4)).toBe(5);
  });

  test('multiply 5 by 2 returns 10', () => {
    expect(multiply(5, 2)).toBe(10);
  });

  test('multiply 4 by 3 returns 12', () => {
    expect(multiply(4, 3)).toBe(12);
  });

  test('divide by zero throws an error', () => {
    expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
  });
});
