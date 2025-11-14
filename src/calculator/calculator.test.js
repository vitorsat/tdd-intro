const calculateIncome = require('./calculator.js')

test('calculate the DESENVOLVEDOR income if is equal 3000', () => {
  expect(calculateIncome('Vitor', 'DESENVOLVEDOR', 3000)).toBe((2400))
})

test('calculate the DESENVOLVEDOR income if is minor than 3000', () => {
  expect(calculateIncome('Vitor', 'DESENVOLVEDOR', 2500)).toBe((2250))
})

test('calculate the DESENVOLVEDOR income if is bigger than 3000', () => {
  expect(calculateIncome('Vitor', 'DESENVOLVEDOR', 5000)).toBe((4000))
})

test('calculate the DBA income is equal 2000', () => {
  expect(calculateIncome('Vitor', 'DBA', 2000)).toBe((1500))
})

test('calculate the DBA income is minor 2000', () => {
  expect(calculateIncome('Vitor', 'DBA', 1500)).toBe((1275))
})

test('calculate the DBA income is bigger 2000', () => {
  expect(calculateIncome('Vitor', 'DBA', 3000)).toBe((2250))
})

test('calculate the TESTADOR income is equal 2000', () => {
  expect(calculateIncome('Vitor', 'TESTADOR', 2000)).toBe((1500))
})

test('calculate the TESTADOR income is minor 2000', () => {
  expect(calculateIncome('Vitor', 'TESTADOR', 1500)).toBe((1275))
})

test('calculate the TESTADOR income is bigger 2000', () => {
  expect(calculateIncome('Vitor', 'TESTADOR', 3000)).toBe((2250))
})

test('calculate the GERENTE income is equal 5000', () => {
  expect(calculateIncome('Vitor', 'GERENTE', 5000)).toBe((3500))
})

test('calculate the GERENTE income is minor 5000', () => {
  expect(calculateIncome('Vitor', 'GERENTE', 4000)).toBe((3200))
})

test('calculate the GERENTE income is bigger 5000', () => {
  expect(calculateIncome('Vitor', 'GERENTE', 6000)).toBe((4200))
})