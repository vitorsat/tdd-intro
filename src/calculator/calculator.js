function defaultResponse(workerName, workerOccupation, incomeFixed, workerIncome) {
  console.log(`Nome: ${workerName} - Cargo: ${workerOccupation} Salario com  desconto: ${incomeFixed} - Salario base: ${workerIncome}`)
}

function calcuateIncomeWPercentage(income, percentage) {
  return income - (income * percentage) 
}

function calculateIncome(workerName, workerOccupation, workerIncome) {  
  if(workerOccupation === "DESENVOLVEDOR" && workerIncome >= 3000) {
    const incomeFixed = calcuateIncomeWPercentage(workerIncome, 0.20)

    defaultResponse(workerName, workerOccupation, workerIncome, incomeFixed)

    return incomeFixed
  }

  if(workerOccupation === "DESENVOLVEDOR" && workerIncome < 3000) {
    const incomeFixed = calcuateIncomeWPercentage(workerIncome, 0.10)

    defaultResponse(workerName, workerOccupation, workerIncome, incomeFixed)

    return incomeFixed
  }

  if((workerOccupation === "DBA" || workerOccupation === "TESTADOR") && workerIncome >= 2000) {
    const incomeFixed = calcuateIncomeWPercentage(workerIncome, 0.25)

    defaultResponse(workerName, workerOccupation, workerIncome, incomeFixed)

    return incomeFixed
  }

  if((workerOccupation === "DBA" || workerOccupation === "TESTADOR") && workerIncome < 2000) {
    const incomeFixed = calcuateIncomeWPercentage(workerIncome, 0.15)

    defaultResponse(workerName, workerOccupation, workerIncome, incomeFixed)

    return incomeFixed
  }

  if(workerOccupation === "GERENTE" && workerIncome >= 5000) {
    const incomeFixed = calcuateIncomeWPercentage(workerIncome, 0.30)

    defaultResponse(workerName, workerOccupation, workerIncome, incomeFixed)

    return incomeFixed
  }

  if(workerOccupation === "GERENTE" && workerIncome < 5000) {
    const incomeFixed = calcuateIncomeWPercentage(workerIncome, 0.20)

    defaultResponse(workerName, workerOccupation, workerIncome, incomeFixed)

    return incomeFixed
  }
}

module.exports = calculateIncome

