function isNumbersDivisibles(firstNumber, secondeNumber) {
  if ((firstNumber%secondeNumber) === 0) return true
}

function findOutDivisibleBy(numberToFindOut) {
  if(isNumbersDivisibles(numberToFindOut, 3) && isNumbersDivisibles(numberToFindOut, 5)) {
    console.log(`${numberToFindOut} é divisivel por 3 e por 5`)

    return 'FizzBuzz'
  }

  if(isNumbersDivisibles(numberToFindOut, 3)) {
    console.log(`${numberToFindOut} é divisivel por 3`)

    return 'Fizz'
  }

  if(isNumbersDivisibles(numberToFindOut, 5)) {
    console.log(`${numberToFindOut} é divisivel por 5`)

    return 'Buzz'
  }
}


module.exports = findOutDivisibleBy