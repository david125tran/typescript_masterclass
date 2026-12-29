type Data = {
    "initial_amount": number;
    "annual_contribution": number;
    "expected_return": number;
    "duration": number;

}

type Result = {
    "year": number;
    "total": number;
    "total_contributions": number;
    "total_interest_earned": number;
}

function calculateInvestment(data: Data): void {
    let result: Result = {
        year: 0,
        total: data.initial_amount,
        total_contributions: 0,
        total_interest_earned: 0,
    };

    // Print the initial investment (year 0)
    printResults(result);

    for (let i = 0; i < data.duration; i++) {

        // Increment investment year
        result.year += 1;

        // Add annual contribution and apply compound growth
        result.total = (result.total + data.annual_contribution)
            * (1 + data.expected_return / 100);

        // Track cumulative annual contributions
        result.total_contributions += data.annual_contribution;

        // Calculate cumulative interest earned
        result.total_interest_earned = result.total
            - result.total_contributions
            - data.initial_amount;

        // Print updated investment results
        printResults(result);
    }
}

function printResults(result: Result): void {
    console.log("-------------------------")
    console.log(`Year: ${result.year}`)
    console.log(`Total: ${result.total}`)
    console.log(`Total Contributions: ${result.total_contributions}`)
    console.log(`Total Interest Earned: ${result.total_interest_earned}`)
}

let investment: Data = {
    "initial_amount": 40000,
    "annual_contribution": 5000,
    "expected_return": 10,
    "duration": 30

}

const results = calculateInvestment(investment)
