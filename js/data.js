
// Step 1: Convert different financial units into lakhs
function convertToLakhs(value, unit) {
    switch (unit) {
        case "rupees":
            return value / 100000;

        case "lakhs":
            return value;

        case "crores":
            return value * 100;

        default:
            return null;
    }
}

// Step 2: Standardize filing dates
function normalizeDate(date) {
    if (date.includes("/")) {
        const [day, month, year] = date.split("/");
        return `${year}-${month}-${day}`;
    }

    return date;
}

// Step 3: Identify duplicate filings
function removeDuplicates(filings) {
    const unique = [];
    const seen = new Set();

    for (const filing of filings) {
        const key = [
            filing.id,
            filing.form,
            filing.financial_year,
            filing.revenue,
            filing.profit
        ].join("|");

        if (!seen.has(key)) {
            seen.add(key);
            unique.push(filing);
        }
    }

    return {
        unique,
        duplicateCount: filings.length - unique.length
    };
}

// Step 4: Process financial accounts
function processAccounts(filings) {
    const accounts = filings.filter(
        filing => filing.form === "Accounts"
    );

    const grouped = {};

    for (const account of accounts) {
        const year = account.financial_year;

        if (!grouped[year]) {
            grouped[year] = [];
        }

        grouped[year].push({
            ...account,
            revenueLakhs: convertToLakhs(
                account.revenue,
                account.unit
            ),
            profitLakhs: convertToLakhs(
                account.profit,
                account.unit
            ),
            filed: normalizeDate(account.filed)
        });
    }

    const yearlyData = [];

    for (const year in grouped) {
        const records = grouped[year];

        // Prefer revised filing when available
        const revised = records.filter(
            record => record.note === "Revised"
        );

        const selected = revised.length > 0
            ? revised[revised.length - 1]
            : records[records.length - 1];

        yearlyData.push(selected);
    }

    return yearlyData.sort((a, b) =>
        a.financial_year.localeCompare(b.financial_year)
    );
}

// Step 5: Find missing financial years
function findMissingYears(yearlyData) {
    const availableYears = yearlyData.map(
        record => record.financial_year
    );

    const missingYears = [];

    for (let year = 2016; year <= 2024; year++) {
        const financialYear = `${year}-${String(year + 1).slice(-2)}`;

        if (!availableYears.includes(financialYear)) {
            missingYears.push(financialYear);
        }
    }

    return missingYears;
}

// Main processing function
export function processFilings(rawData) {
    const duplicateResult = removeDuplicates(rawData.filings);

    const yearlyData = processAccounts(duplicateResult.unique);

    const missingYears = findMissingYears(yearlyData);

    return {
        company: rawData.company,
        totalFilings: rawData.filings.length,
        duplicateCount: duplicateResult.duplicateCount,
        yearlyData,
        missingYears
    };
}
