/** Per-role prep content shared by the mock chat and the Prepare pages. Keyed by job id. */
export type RoleKit = {
  needs: string[];
  questions: string[];
  topics: string[];
  domain: string[];
  summary: string;
  bullets: string[];
  /** The user's current, untailored bullets (mock), shown as "before". */
  before: string[];
  technical: [string, string];
};

export const roleKits: Record<string, RoleKit> = {
  "fe-1": {
    needs: ["React and TypeScript in production", "Accessible, responsive UI (WCAG 2.2 AA)", "Performance work: Core Web Vitals, bundle size", "Working with REST APIs and payment flows"],
    questions: ["How does React decide when to re-render, and how would you stop needless re-renders?", "Walk me through building an accessible modal dialog.", "How would you make a slow transactions page load faster?", "Tell me about a UI bug that reached production and how you fixed it."],
    topics: ["React hooks and memoisation", "Keyboard focus and ARIA", "Web Vitals (LCP, INP, CLS)", "Handling money safely in the UI (rounding, currencies)"],
    domain: ["Payments flow: authorise, capture, settle, refund", "Idempotency keys stop double charges on retries", "Show amounts in minor units and format per locale (₹1,23,456.00)", "PCI DSS: card data never touches your own frontend code, use the gateway's hosted fields", "Fintech UIs need clear error and pending states for every transaction"],
    summary: "Frontend engineer with 3 years building fast, accessible React and TypeScript apps. Shipped payment and dashboard features used by 200k+ customers.",
    bullets: ["Cut checkout page load time by 38% by code-splitting and lazy-loading payment widgets.", "Rebuilt the transaction history table to WCAG 2.2 AA, raising accessibility audit score from 71 to 98.", "Built a shared component library in TypeScript adopted by 4 product teams."],
    before: ["Worked on the checkout page.", "Fixed accessibility issues in tables.", "Made reusable components."],
    technical: ["How does React decide when to re-render, and how would you stop needless re-renders?", "How would you make a slow transactions page load faster?"],
  },
  "da-1": {
    needs: ["Strong SQL (joins, window functions)", "Excel / Google Sheets and a BI tool (Power BI or Tableau)", "Basic statistics and A/B test reading", "Turning numbers into a clear story for managers"],
    questions: ["Write a query to find the top 3 products by revenue in each region.", "How would you find out why sales dropped 12% last week?", "Explain the difference between mean and median, and when each misleads.", "Tell me about a time your analysis changed a decision."],
    topics: ["SQL window functions (RANK, ROW_NUMBER)", "Retail KPIs: basket size, conversion, sell-through", "Dashboard design basics", "A/B testing and significance"],
    domain: ["Key retail metrics: average order value, conversion rate, stock turnover, footfall", "Seasonality matters: compare to the same week last year, not last week", "Cohort analysis shows whether customers come back", "Clean data first: duplicates, returns and cancelled orders skew revenue"],
    summary: "Data analyst skilled in SQL, Power BI and Excel, turning sales data into clear actions. Comfortable presenting findings to non-technical teams.",
    bullets: ["Built a Power BI sales dashboard used weekly by 12 store managers.", "Found a pricing error through SQL analysis that recovered ₹8 lakh in monthly revenue.", "Automated a weekly Excel report, saving the team 5 hours a week."],
    before: ["Made dashboards in Power BI.", "Did SQL analysis on sales data.", "Prepared weekly Excel reports."],
    technical: ["Write a query to find the top 3 products by revenue in each region.", "How would you find out why sales dropped 12% last week?"],
  },
  "qa-1": {
    needs: ["Test automation with Selenium or Playwright", "API testing (Postman, REST Assured)", "CI pipelines and flaky-test management", "Healthcare compliance awareness"],
    questions: ["How do you decide what to automate and what to test manually?", "How would you deal with a flaky end-to-end test?", "Design test cases for a patient appointment booking form.", "Tell me about a critical bug you caught before release."],
    topics: ["Page Object Model", "Test pyramid", "API contract testing", "Test data privacy for health records"],
    domain: ["Patient data is sensitive: use masked or synthetic test data, never real records", "HIPAA and India's DPDP Act shape how data is stored and logged", "Audit trails must be tested, not just features", "Downtime risk is high, so regression suites must be reliable"],
    summary: "QA automation engineer with 4 years building reliable Playwright and API test suites for regulated products.",
    bullets: ["Raised automated regression coverage from 35% to 80%, cutting release testing from 3 days to 1.", "Reduced flaky test rate from 12% to under 2% by fixing waits and test data setup.", "Added API contract tests that caught 20+ breaking changes before release."],
    before: ["Wrote automated tests.", "Fixed flaky tests.", "Did API testing."],
    technical: ["How would you deal with a flaky end-to-end test?", "Design test cases for a patient appointment booking form."],
  },
  "be-1": {
    needs: ["Java 17+ and Spring Boot", "REST API design and SQL databases", "Basics of cloud deployment (Docker, AWS)", "Writing tests (JUnit, Mockito)"],
    questions: ["Explain how Spring dependency injection works.", "How would you design a rate limiter for an API?", "What happens when two requests update the same database row?", "Tell me about a production issue you debugged."],
    topics: ["Spring Boot internals", "Transactions and isolation levels", "Caching with Redis", "Docker and basic AWS services"],
    domain: ["Cloud services need multi-tenancy: keep each customer's data separate", "Design APIs to be idempotent and versioned", "Observability: logs, metrics and traces", "Scaling: stateless services behind a load balancer"],
    summary: "Backend developer working in Java and Spring Boot, building reliable REST APIs and cloud services.",
    bullets: ["Built a Spring Boot billing API handling 1M+ requests a day at p95 under 120 ms.", "Added Redis caching that cut database load by 45%.", "Wrote JUnit and integration tests that took coverage from 40% to 78%."],
    before: ["Built APIs in Spring Boot.", "Added caching with Redis.", "Wrote unit tests."],
    technical: ["Explain how Spring dependency injection works.", "What happens when two requests update the same database row?"],
  },
  "do-1": {
    needs: ["CI/CD (GitHub Actions, Jenkins)", "Docker and Kubernetes", "Terraform and a major cloud", "Monitoring and on-call"],
    questions: ["How would you design a zero-downtime deployment?", "A pod keeps restarting. How do you debug it?", "How do you manage secrets in a pipeline?", "Tell me about an outage you handled."],
    topics: ["Kubernetes basics", "Terraform state", "Blue/green and canary releases", "Prometheus and Grafana"],
    domain: ["Logistics runs 24/7: plan for peak loads at festivals and sale days", "Tracking systems need high availability", "Cost control: right-size and autoscale", "Incident response: runbooks and blameless postmortems"],
    summary: "DevOps engineer automating builds, deployments and infrastructure on AWS and Kubernetes.",
    bullets: ["Moved 30 services to Kubernetes, cutting deploy time from 40 to 8 minutes.", "Wrote Terraform modules that made new environments take 1 hour instead of 2 days.", "Set up alerting that halved mean time to recovery."],
    before: ["Moved services to Kubernetes.", "Wrote Terraform scripts.", "Set up monitoring and alerts."],
    technical: ["How would you design a zero-downtime deployment?", "A pod keeps restarting. How do you debug it?"],
  },
  "mb-1": {
    needs: ["Kotlin and Jetpack Compose", "Android lifecycle and architecture (MVVM)", "Secure storage and payments SDKs", "Play Store releases"],
    questions: ["Explain the Android activity lifecycle.", "How would you store a user's payment token securely?", "How do you keep a Compose screen from recomposing too often?", "Tell me about an app crash you fixed."],
    topics: ["Coroutines and Flow", "Compose state", "Android Keystore", "Offline-first data"],
    domain: ["UPI flows: intent-based payments and status callbacks", "Never store card data on device; use tokens", "Handle poor networks and retries gracefully", "RBI rules on device binding and two-factor checks"],
    summary: "Android developer building secure, fast payment apps in Kotlin and Jetpack Compose.",
    bullets: ["Built a UPI payment flow with a 99.2% success rate.", "Cut app start time by 35% by deferring heavy SDK setup.", "Reduced crash rate from 1.8% to 0.3% using Crashlytics data."],
    before: ["Built a UPI payment screen.", "Improved app start time.", "Fixed crashes."],
    technical: ["Explain the Android activity lifecycle.", "How would you store a user's payment token securely?"],
  },
  "sec-1": {
    needs: ["SIEM monitoring and alert triage", "Networking and log analysis", "Phishing and malware basics", "Clear incident notes and escalation"],
    questions: ["Walk me through how you'd triage a suspicious login alert.", "What's the difference between an IDS and an IPS?", "How do you tell if an email is phishing?", "Tell me about a time you had to act fast under pressure."],
    topics: ["MITRE ATT&CK tactics", "Windows event IDs (4624, 4625, 4688)", "TCP/IP and common ports", "Incident response lifecycle"],
    domain: ["Insurance holds sensitive personal and health data, so breaches are costly and regulated", "IRDAI and CERT-In rules: report serious incidents within 6 hours", "Most attacks start with phishing or stolen passwords", "False positives waste analyst time; good triage notes help tune rules"],
    summary: "Security analyst with SOC experience triaging SIEM alerts, investigating phishing and writing clear incident reports.",
    bullets: ["Triaged 60+ SIEM alerts a shift in Splunk with a 98% SLA hit rate.", "Investigated a phishing campaign and blocked 14 malicious domains within an hour.", "Wrote 5 detection rule tweaks that cut false positives by 30%."],
    before: ["Monitored SIEM alerts.", "Investigated phishing emails.", "Tuned detection rules."],
    technical: ["Walk me through how you'd triage a suspicious login alert.", "How do you tell if an email is phishing?"],
  },
};
