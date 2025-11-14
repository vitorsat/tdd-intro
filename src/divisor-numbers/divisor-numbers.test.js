const findOutDivisibleBy = require('./divisor-numbers.js')

test('find out if the number is divisible by 3', () => {
  expect(findOutDivisibleBy(3)).toBe(('Fizz'))
})

test('find out if the number is divisible by 5', () => {
  expect(findOutDivisibleBy(5)).toBe(('Buzz'))
})

test('find out if the number is divisible by 3 and 5', () => {
  expect(findOutDivisibleBy(15)).toBe(('FizzBuzz'))
})
