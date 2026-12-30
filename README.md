# FileSure – Company Intelligence Dashboard

### Transforming Financial Filings into Meaningful Business Insights

## 1. Project Overview

FileSure is an interactive company intelligence dashboard developed to transform raw financial filing records into meaningful, structured, and easy-to-understand business insights.

The application analyzes fictional company filing data from **Tarangini Packaging Private Limited** and presents its financial performance, filing distribution, business milestones, and potential data quality issues through interactive visualizations.

The main objective is to make complex company filing information easier to explore, understand, and investigate.

## 2. Project Objectives

- Convert raw JSON filing records into structured financial information.
- Analyze year-wise revenue and profit performance.
- Present company milestones through a chronological timeline.
- Identify duplicate, missing, and inconsistent filing records.
- Highlight unusual financial changes that may require further investigation.
- Provide an intuitive and responsive dashboard experience.

## 3. Key Features

### Financial Performance Analysis
- Displays year-wise revenue and profit trends.
- Uses interactive charts to compare financial performance.
- Converts different financial units into a common unit (₹ Lakhs).
- Highlights profitability changes across financial years.

### Filing Distribution
- Visualizes the distribution of different filing categories.
- Displays filing counts using a doughnut chart.
- Provides additional information through chart tooltips.

### Company Journey Timeline
- Presents important company events chronologically.
- Includes incorporation, share allotment, loan activities, and director changes.
- Helps users understand the company's business journey.

### Data Quality Insights
Identifies potential data quality concerns such as:
- Duplicate financial filings.
- Missing financial year records.
- Revised financial statements.
- Loan registration and repayment date inconsistencies.
- Unusual revenue fluctuations.

### Financial Records
- Displays processed financial filing records.
- Organizes financial information by financial year.
- Makes important financial values easier to compare.

### Responsive User Interface
- Dashboard layout adapts to different screen sizes.
- Includes sidebar-based navigation.
- Provides a structured viewing experience on desktop and mobile devices.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Dashboard structure |
| CSS3 | Styling and responsive layout |
| JavaScript ES6 | Data processing and application logic |
| Chart.js | Interactive financial visualizations |
| JSON | Structured filing data storage |
| Git | Version control |
| GitHub | Source code management |

## 5. Data Processing and Normalization

The application processes raw filing data using JavaScript functions.

The processing workflow includes:

1. **Unit Conversion:** Converts rupees, lakhs, and crores into a standardized ₹ Lakhs format.
2. **Date Normalization:** Standardizes filing dates into a consistent date format.
3. **Duplicate Detection:** Identifies duplicate filing records using filing attributes.
4. **Financial Record Selection:** Selects revised financial statements when available.
5. **Missing Year Detection:** Identifies financial years without available accounts records.
6. **Data Preparation:** Organizes processed records for charts, tables, and dashboard insights.

## 6. Data Quality Investigation

FileSure includes a data quality investigation component that highlights records requiring additional attention.

| Finding | Description |
|---|---|
| Duplicate Filing | Identifies repeated filing records. |
| Missing Financial Year | Highlights years without available accounts data. |
| Revised Filing | Identifies financial statements marked as revised. |
| Date Inconsistency | Detects loan repayment dates preceding registration dates. |
| Revenue Anomaly | Highlights unusually large changes in reported revenue. |

These findings are potential investigation indicators and should not automatically be treated as confirmed errors or fraud.

## 7. Project Architecture

```text
Raw JSON Filing Data
        |
        v
JavaScript Data Processing
        |
        v
Data Normalization
        |
        v
Data Quality Investigation
        |
        v
Dashboard Rendering
        |
        +----------------------+
        |          |           |
        v          v           v
   Financial   Company     Data Quality
   Charts      Timeline    Insights
        |
        v
 Financial Records
```

## 8. Project Folder Structure

```text
filesure-company-story/
├── index.html
├── README.md
├── data/
│   └── filings.json
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── data.js
└── assets/
```

## 9. How to Run the Project Locally

**Prerequisites**
- Visual Studio Code
- Modern web browser
- Live Server extension

**Steps**

1. Clone the repository:

   `git clone https://github.com/Nandini280605/FileSure-Company-Intelligence.git`

2. Open the cloned project folder in Visual Studio Code.
3. Install the Live Server extension if required.
4. Open `index.html`.
5. Right-click and select **Open with Live Server**.
6. Explore the dashboard in your browser.

## 10. AI-Assisted Development

AI assistance was used during the development process for:
- Understanding project requirements.
- Planning the dashboard structure.
- Exploring JavaScript implementation approaches.
- Debugging and resolving development issues.
- Improving UI structure and documentation.

AI-generated suggestions were reviewed, tested, and modified during implementation. Development decisions and final testing were performed as part of the project workflow.

## 11. Limitations

- The dashboard currently uses a predefined fictional JSON dataset.
- Financial anomaly detection is rule-based and does not establish the cause of an unusual change.
- Missing financial records are identified based on the available dataset.
- The application does not connect to live government filing databases.

## 12. Future Enhancements

- Integration with real-time company filing data sources.
- Advanced financial trend and anomaly analysis.
- Search and filtering of company filing records.
- Exporting financial reports.
- Additional company comparison features.
- More advanced data quality validation rules.

## 13. Disclaimer

Tarangini Packaging Private Limited is a fictional company created for this project demonstration. All company details and financial figures used in the dashboard are fictional and should not be considered actual company records or financial information.

## 14. Repository

**GitHub:** [FileSure – Company Intelligence Dashboard](https://github.com/Nandini280605/FileSure-Company-Intelligence)

---

**Developed as a company intelligence and financial data visualization project.**