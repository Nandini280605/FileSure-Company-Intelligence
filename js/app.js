
import { processFilings } from "./data.js";


function renderFinancialChart(yearlyData) {

    const chartContainer =
        document.getElementById("financialChart");

    chartContainer.innerHTML = `
        <canvas id="financialPerformanceChart"></canvas>
    `;

    const ctx = document.getElementById(
        "financialPerformanceChart"
    );

    new Chart(ctx, {
        type: "bar",

        data: {
            labels: yearlyData.map(
                item => item.financial_year
            ),

            datasets: [
                {
                    type: "bar",
                    label: "Revenue (₹ Lakhs)",
                    data: yearlyData.map(
                        item => item.revenueLakhs
                    ),
                    backgroundColor: "#8172df",
                    borderRadius: 5,
                    yAxisID: "y"
                },

                {
                    type: "line",
                    label: "Profit (₹ Lakhs)",
                    data: yearlyData.map(
                        item => item.profitLakhs
                    ),
                    borderColor: "#e49a42",
                    backgroundColor: "#e49a42",
                    borderWidth: 3,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    tension: 0.3,
                    yAxisID: "y1"
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                mode: "index",
                intersect: false
            },

            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },

                tooltip: {
                    backgroundColor: "#172033",
                    padding: 12
                }
            },

            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },

                y: {
                    beginAtZero: true,
                    position: "left",
                    title: {
                        display: true,
                        text: "Revenue (₹ Lakhs)"
                    }
                },

                y1: {
                    position: "right",
                    title: {
                        display: true,
                        text: "Profit (₹ Lakhs)"
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}
const doughnutLabels = {
    id: "doughnutLabels",

    afterDatasetsDraw(chart) {
        const { ctx } = chart;
        const dataset = chart.data.datasets[0];
        const meta = chart.getDatasetMeta(0);

        ctx.save();
        ctx.font = "bold 14px Arial";
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        meta.data.forEach((arc, index) => {
            const position = arc.tooltipPosition();

            ctx.fillText(
                dataset.data[index],
                position.x,
                position.y
            );
        });

        ctx.restore();
    }
};
function renderFilingDistribution(filings) {

    const counts = {};

    filings.forEach(filing => {
        const category = filing.form;
        counts[category] = (counts[category] || 0) + 1;
    });

    const labels = Object.keys(counts);
    const values = Object.values(counts);

    const canvas = document.getElementById(
        "filingDistributionChart"
    );

    new Chart(canvas, {
        type: "doughnut",
        plugins: [doughnutLabels],

        data: {
            labels: labels,

            datasets: [{
                data: values,
                backgroundColor: [
                    "#8172df",
                    "#e49a42",
                    "#36a6a0",
                    "#e87991",
                    "#5b91d1",
                    "#9aaf68",
                    "#a78bba"
                ],
                borderWidth: 3,
                borderColor: "#ffffff",
                hoverOffset: 8
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "65%",
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ": " + context.raw + " filings";
                        }
                    }
                }
            }
        }
    });
}



function renderCompanyTimeline(filings) {

    const container = document.getElementById("companyTimeline");

    const years = [
    "2016",
    "2017-18",
    "2018-19",
    "2019",
    "2020",
    "2020-21",
    "2021-22",
    "2022-23",
    "2023-24",
    "2024-25"
];
    const milestones = years.map(year => {

        let records = filings.filter(filing => {

            if (year === "2016") {
                return filing.form === "Incorporation";
            }

            if (year === "2019") {
                return filing.form === "Share allotment" ||
                    filing.form === "Loan registered" ||
                    filing.form === "Loan repaid";
            }

            if (year === "2020") {
                return filing.form === "Director joined" ||
                    filing.form === "Director left";
            }

            return filing.financial_year === year;
        });

        return { year, records };
    });

    container.innerHTML = `
        <div class="year-journey">

            <div class="year-circle">

                <div class="year-center">
                    <span>🏢</span>
                    <h3>Tarangini</h3>
                    <p>Packaging</p>
                </div>

                ${milestones.map((item, index) => `
                    <button
                        class="year-node"
                        data-index="${index}"
                        type="button"
                    >
                        ${item.year}
                    </button>
                `).join("")}

            </div>

            <div class="year-details">
                <span>SELECTED YEAR</span>
                <div id="yearDetailContent"></div>
            </div>

        </div>
    `;

    const buttons = container.querySelectorAll(".year-node");
    const detail = document.getElementById("yearDetailContent");

    function showYear(index) {

        const selected = milestones[index];

        buttons.forEach(button => {
            button.classList.toggle(
                "active",
                Number(button.dataset.index) === index
            );
        });

        const content = selected.records.length
            ? selected.records.map(record => `
                <div class="year-record">
                    <strong>${record.form}</strong>
                    <p>Filing ID: ${record.id}</p>
                    <p>Filed: ${record.filed}</p>

                    ${record.revenue !== undefined
                        ? `<p>Revenue: ${record.revenue} ${record.unit}</p>`
                        : ""}

                    ${record.profit !== undefined
                        ? `<p>Profit: ${record.profit} ${record.unit}</p>`
                        : ""}
                </div>
            `).join("")
            : "<p>No filing records available for this year.</p>";

        detail.innerHTML = `
            <h3>${selected.year}</h3>
            ${content}
        `;
    }

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            showYear(Number(button.dataset.index));
        });
    });

    showYear(0);
}



function renderDataQualityIssues(rawData, result) {

    const issuesList = document.getElementById("issuesList");
    const issues = [];

    // 1. Duplicate Filing
    const duplicateRecords = rawData.filings.filter(
        filing => filing.id === "S1081"
    );

    if (result.duplicateCount > 0) {
        const record = duplicateRecords[0];

        issues.push({
            title: "Duplicate Filing",
            id: record.id,
            year: record.financial_year,
            date: record.filed,
            evidence: "Same filing ID appears more than once.",
            why: "Duplicate records may affect filing counts and financial analysis.",
            severity: "Warning",
            color: "warning"
        });
    }

    // 2. Missing Financial Year
    result.missingYears.forEach(year => {
        issues.push({
            title: "Missing Financial Year",
            id: "N/A",
            year: year,
            date: "N/A",
            evidence: "No Accounts filing found for this year.",
            why: "Missing financial information creates a gap in the company's performance history.",
            severity: "Warning",
            color: "warning"
        });
    });

    // 3. Revised Filing
    const revisedRecord = rawData.filings.find(
        filing =>
            filing.form === "Accounts" &&
            filing.note === "Revised"
    );

    if (revisedRecord) {
        issues.push({
            title: "Revised Financial Filing",
            id: revisedRecord.id,
            year: revisedRecord.financial_year,
            date: revisedRecord.filed,
            evidence: "Revised financial figures were submitted.",
            why: "Earlier reported figures were updated. The revised values should be used for analysis.",
            severity: "Low",
            color: "low"
        });
    }

    // 4. Loan Date Inconsistency
    const loanRegistered = rawData.filings.find(
        filing => filing.form === "Loan registered"
    );

    const loanRepaid = rawData.filings.find(
        filing => filing.form === "Loan repaid"
    );

    if (
        loanRegistered &&
        loanRepaid &&
        loanRepaid.filed < loanRegistered.filed
    ) {
        issues.push({
            title: "Loan Date Inconsistency",
            id: `${loanRegistered.id} / ${loanRepaid.id}`,
            year: "N/A",
            date: `${loanRepaid.filed} / ${loanRegistered.filed}`,
            evidence: "Repayment date is earlier than registration date.",
            why: "The incorrect chronology may indicate a reporting or data-entry issue.",
            severity: "Critical",
            color: "critical"
        });
    }

    // 5. Unusual Revenue Decline
    const previousYear = result.yearlyData.find(
        record => record.financial_year === "2022-23"
    );

    const currentYear = result.yearlyData.find(
        record => record.financial_year === "2023-24"
    );

    if (previousYear && currentYear) {

        const revenueDrop =
            ((previousYear.revenueLakhs - currentYear.revenueLakhs)
            / previousYear.revenueLakhs) * 100;

        if (revenueDrop > 80) {
            issues.push({
                title: "Unusual Revenue Decline",
                id: `${previousYear.id} / ${currentYear.id}`,
                year: "2022-23 to 2023-24",
                date: `${previousYear.filed} / ${currentYear.filed}`,
                evidence: `Revenue declined by ${revenueDrop.toFixed(2)}%.`,
                why: "Such a sharp decline needs verification for possible business or reporting changes.",
                severity: "Critical",
                color: "critical"
            });
        }
    }

    // Update counters
    document.getElementById("dataIssues").textContent =
        issues.length;

    const issueCount = document.getElementById("issueCount");

    if (issueCount) {
        issueCount.textContent = `${issues.length} Findings`;
    }

    // Display compact two-column layout
    issuesList.innerHTML = `
        <div class="quality-table">

            <div class="quality-header">
                <div>ISSUE DETECTED & EVIDENCE</div>
                <div>WHY IT MATTERS</div>
            </div>

            ${issues.map(issue => `
                <div class="quality-row">

                    <div class="quality-details">

                        <h3>${issue.title}</h3>

                        <div class="quality-meta">
                            <span><strong>ID:</strong> ${issue.id}</span>
                            <span><strong>FY:</strong> ${issue.year}</span>
                            <span><strong>Date:</strong> ${issue.date}</span>
                        </div>

                        <p>${issue.evidence}</p>

                        <span class="quality-severity ${issue.color}">
                            ${issue.severity}
                        </span>

                    </div>

                    <div class="quality-impact">
                        <p>${issue.why}</p>
                    </div>

                </div>
            `).join("")}

        </div>
    `;
}






async function loadCompanyData() {
    try {
        const response = await fetch("./data/filings.json");

        if (!response.ok) {
            throw new Error("Unable to load JSON file");
        }

        const rawData = await response.json();

        const result = processFilings(rawData);

        // Company name
        document.getElementById("companyName").textContent =
            result.company;

        // Total filings
        document.getElementById("totalFilings").textContent =
            result.totalFilings;

        // Latest financial record
        const latest = result.yearlyData[
            result.yearlyData.length - 1
        ];

        document.getElementById("latestRevenue").textContent =
            "₹" + latest.revenueLakhs.toFixed(2) + " Lakhs";

        document.getElementById("latestProfit").textContent =
            "₹" + latest.profitLakhs.toFixed(2) + " Lakhs";


        // Financial table
        const table = document.getElementById("financialTable");

        table.innerHTML = "";

        result.yearlyData.forEach(record => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${record.financial_year}</td>
                <td>₹${record.revenueLakhs.toFixed(2)}</td>
                <td>₹${record.profitLakhs.toFixed(2)}</td>
                <td>${record.id}</td>
            `;

            table.appendChild(row);

        });
        renderFinancialChart(result.yearlyData);
        renderFilingDistribution(rawData.filings);
        renderCompanyTimeline(rawData.filings);
        renderDataQualityIssues(rawData, result);
        console.log("Dashboard data loaded successfully!");

    } catch (error) {
        console.error("Dashboard Error:", error);
    }
}

loadCompanyData();
