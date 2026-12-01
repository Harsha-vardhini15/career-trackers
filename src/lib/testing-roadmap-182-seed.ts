import { RoadmapDay, WeeklyMilestone } from "@/types/database";

export interface RawTestingRoadmapRow {
  day: number;
  week: number;
  phase: string;
  topic: string;
  practicalTask: string;
  expectedOutput: string;
  plannedHours: number;
}

export const SOFTWARE_TESTING_26_WEEKS: Array<{
  week: number;
  phase: string;
  startDay: number;
  endDay: number;
}> = [
  { week: 1, phase: "Manual Testing – Fundamentals", startDay: 1, endDay: 7 },
  { week: 2, phase: "Manual Testing – Testing Types", startDay: 8, endDay: 14 },
  { week: 3, phase: "Manual Testing – Test Design", startDay: 15, endDay: 21 },
  { week: 4, phase: "Manual Testing – Documentation & Agile", startDay: 22, endDay: 28 },
  { week: 5, phase: "API Testing & SQL", startDay: 29, endDay: 35 },
  { week: 6, phase: "Java – Fundamentals", startDay: 36, endDay: 42 },
  { week: 7, phase: "Java – OOP & Core Concepts", startDay: 43, endDay: 49 },
  { week: 8, phase: "Selenium – Introduction & Setup", startDay: 50, endDay: 56 },
  { week: 9, phase: "Selenium – Locators & Waits", startDay: 57, endDay: 63 },
  { week: 10, phase: "Selenium – Web Element Handling", startDay: 64, endDay: 70 },
  { week: 11, phase: "Selenium – Practical & Assessment", startDay: 71, endDay: 77 },
  { week: 12, phase: "TestNG – Fundamentals", startDay: 78, endDay: 84 },
  { week: 13, phase: "TestNG – Advanced", startDay: 85, endDay: 91 },
  { week: 14, phase: "Maven & Page Object Model", startDay: 92, endDay: 98 },
  { week: 15, phase: "Framework Development", startDay: 99, endDay: 105 },
  { week: 16, phase: "JavaScript & Playwright Setup", startDay: 106, endDay: 112 },
  { week: 17, phase: "Playwright – Fundamentals", startDay: 113, endDay: 119 },
  { week: 18, phase: "Playwright – Locators & Actions", startDay: 120, endDay: 126 },
  { week: 19, phase: "Playwright – Advanced Elements", startDay: 127, endDay: 133 },
  { week: 20, phase: "Playwright – Framework & Project", startDay: 134, endDay: 140 },
  { week: 21, phase: "Git, GitHub & CI/CD Basics", startDay: 141, endDay: 147 },
  { week: 22, phase: "Jenkins Integration", startDay: 148, endDay: 154 },
  { week: 23, phase: "Jenkins Pipelines & Reporting", startDay: 155, endDay: 161 },
  { week: 24, phase: "Final Project – Manual & Selenium", startDay: 162, endDay: 168 },
  { week: 25, phase: "Final Project – Playwright & Jenkins", startDay: 169, endDay: 175 },
  { week: 26, phase: "Interview & Job Preparation", startDay: 176, endDay: 182 },
];

export const SOFTWARE_TESTING_182_ROWS: RawTestingRoadmapRow[] = [
  // Week 1: Manual Testing – Fundamentals
  { day: 1, week: 1, phase: "Manual Testing – Fundamentals", topic: "Introduction to software and software testing", practicalTask: "Identify 10 possible defects in a familiar website", expectedOutput: "10 observations", plannedHours: 2.75 },
  { day: 2, week: 1, phase: "Manual Testing – Fundamentals", topic: "Why testing is necessary and objectives of testing", practicalTask: "Analyse examples of software failures", expectedOutput: "Testing rationale notes", plannedHours: 2.75 },
  { day: 3, week: 1, phase: "Manual Testing – Fundamentals", topic: "SDLC – Software Development Life Cycle", practicalTask: "Draw the SDLC flow", expectedOutput: "SDLC diagram", plannedHours: 2.75 },
  { day: 4, week: 1, phase: "Manual Testing – Fundamentals", topic: "SDLC models – Waterfall, Agile and V-model", practicalTask: "Compare the three models", expectedOutput: "Comparison notes", plannedHours: 2.75 },
  { day: 5, week: 1, phase: "Manual Testing – Fundamentals", topic: "STLC – Software Testing Life Cycle", practicalTask: "Draw the STLC workflow", expectedOutput: "STLC diagram", plannedHours: 2.75 },
  { day: 6, week: 1, phase: "Manual Testing – Fundamentals", topic: "Verification vs Validation; QA vs QC vs Testing", practicalTask: "Write differences with examples", expectedOutput: "Comparison sheet", plannedHours: 2.75 },
  { day: 7, week: 1, phase: "Manual Testing – Fundamentals", topic: "Weekly revision and assessment", practicalTask: "Complete 25 MCQs and explain SDLC/STLC", expectedOutput: "Quiz score and revision notes", plannedHours: 2.75 },

  // Week 2: Manual Testing – Testing Types
  { day: 8, week: 2, phase: "Manual Testing – Testing Types", topic: "Manual vs Automation Testing", practicalTask: "Compare when each approach is useful", expectedOutput: "Comparison table", plannedHours: 2.75 },
  { day: 9, week: 2, phase: "Manual Testing – Testing Types", topic: "Black Box Testing", practicalTask: "Test a login page without viewing source code", expectedOutput: "Login observations", plannedHours: 2.75 },
  { day: 10, week: 2, phase: "Manual Testing – Testing Types", topic: "White Box Testing", practicalTask: "Understand basic code paths and conditions", expectedOutput: "Decision/path notes", plannedHours: 2.75 },
  { day: 11, week: 2, phase: "Manual Testing – Testing Types", topic: "Grey Box Testing", practicalTask: "Test an application with partial internal knowledge", expectedOutput: "Test observations", plannedHours: 2.75 },
  { day: 12, week: 2, phase: "Manual Testing – Testing Types", topic: "Functional Testing", practicalTask: "Test registration, login and search", expectedOutput: "Functional checklist", plannedHours: 2.75 },
  { day: 13, week: 2, phase: "Manual Testing – Testing Types", topic: "Non-functional Testing", practicalTask: "Explore usability, performance and compatibility", expectedOutput: "Non-functional checklist", plannedHours: 2.75 },
  { day: 14, week: 2, phase: "Manual Testing – Testing Types", topic: "Weekly revision – testing types", practicalTask: "Complete 25 MCQs and classify scenarios", expectedOutput: "Assessment score", plannedHours: 2.75 },

  // Week 3: Manual Testing – Test Design
  { day: 15, week: 3, phase: "Manual Testing – Test Design", topic: "Test Scenario vs Test Case", practicalTask: "Write 15 test scenarios", expectedOutput: "15 scenarios", plannedHours: 2.75 },
  { day: 16, week: 3, phase: "Manual Testing – Test Design", topic: "Test case structure and components", practicalTask: "Write 15 detailed test cases", expectedOutput: "15 test cases", plannedHours: 2.75 },
  { day: 17, week: 3, phase: "Manual Testing – Test Design", topic: "Boundary Value Analysis (BVA)", practicalTask: "Solve 10 boundary-value examples", expectedOutput: "BVA worksheet", plannedHours: 2.75 },
  { day: 18, week: 3, phase: "Manual Testing – Test Design", topic: "Equivalence Partitioning", practicalTask: "Create valid and invalid input groups", expectedOutput: "Equivalence classes", plannedHours: 2.75 },
  { day: 19, week: 3, phase: "Manual Testing – Test Design", topic: "Decision Table Testing", practicalTask: "Model a login or discount rule", expectedOutput: "Decision table", plannedHours: 2.75 },
  { day: 20, week: 3, phase: "Manual Testing – Test Design", topic: "State Transition Testing", practicalTask: "Model login account lockout states", expectedOutput: "State diagram and cases", plannedHours: 2.75 },
  { day: 21, week: 3, phase: "Manual Testing – Test Design", topic: "Weekly practical assessment", practicalTask: "Write 25 test cases using design techniques", expectedOutput: "Assessment and test cases", plannedHours: 2.75 },

  // Week 4: Manual Testing – Documentation & Agile
  { day: 22, week: 4, phase: "Manual Testing – Documentation & Agile", topic: "Test Plan and Test Strategy", practicalTask: "Create a sample test plan", expectedOutput: "Test plan document", plannedHours: 2.75 },
  { day: 23, week: 4, phase: "Manual Testing – Documentation & Agile", topic: "Test Execution Report and RTM", practicalTask: "Prepare execution report and traceability matrix", expectedOutput: "Report and RTM", plannedHours: 2.75 },
  { day: 24, week: 4, phase: "Manual Testing – Documentation & Agile", topic: "Bug reporting and Bug Life Cycle", practicalTask: "Write five sample bug reports", expectedOutput: "Five defect reports", plannedHours: 2.75 },
  { day: 25, week: 4, phase: "Manual Testing – Documentation & Agile", topic: "Severity vs Priority; retesting, regression, smoke and sanity", practicalTask: "Classify 15 testing scenarios", expectedOutput: "Classification worksheet", plannedHours: 2.75 },
  { day: 26, week: 4, phase: "Manual Testing – Documentation & Agile", topic: "Agile and Scrum – roles and ceremonies", practicalTask: "Create a sample sprint workflow", expectedOutput: "Sprint board / notes", plannedHours: 2.75 },
  { day: 27, week: 4, phase: "Manual Testing – Documentation & Agile", topic: "Real-time manual testing project", practicalTask: "Test an e-commerce application", expectedOutput: "Executed test cases", plannedHours: 2.75 },
  { day: 28, week: 4, phase: "Manual Testing – Documentation & Agile", topic: "Phase 1 examination", practicalTask: "Complete 50 MCQs and practical review", expectedOutput: "Phase 1 score and project review", plannedHours: 2.75 },

  // Week 5: API Testing & SQL
  { day: 29, week: 5, phase: "API Testing & SQL", topic: "API fundamentals, client-server and REST", practicalTask: "Trace a request-response flow", expectedOutput: "API flow notes", plannedHours: 2.75 },
  { day: 30, week: 5, phase: "API Testing & SQL", topic: "HTTP methods – GET, POST, PUT, PATCH, DELETE", practicalTask: "Test methods against a practice API", expectedOutput: "Method test collection", plannedHours: 2.75 },
  { day: 31, week: 5, phase: "API Testing & SQL", topic: "HTTP status codes, headers, body and JSON", practicalTask: "Validate API responses", expectedOutput: "Response validation notes", plannedHours: 2.75 },
  { day: 32, week: 5, phase: "API Testing & SQL", topic: "Postman installation, collections and environments", practicalTask: "Create a Postman collection", expectedOutput: "Saved collection", plannedHours: 2.75 },
  { day: 33, week: 5, phase: "API Testing & SQL", topic: "API authentication and positive/negative testing", practicalTask: "Test valid and invalid requests", expectedOutput: "API test results", plannedHours: 2.75 },
  { day: 34, week: 5, phase: "API Testing & SQL", topic: "SQL basics – SELECT, WHERE, ORDER BY, INSERT, UPDATE, DELETE", practicalTask: "Execute 20 SQL queries", expectedOutput: "SQL script", plannedHours: 2.75 },
  { day: 35, week: 5, phase: "API Testing & SQL", topic: "SQL JOIN, GROUP BY and aggregates", practicalTask: "Validate sample database records", expectedOutput: "SQL practice and assessment", plannedHours: 2.75 },

  // Week 6: Java – Fundamentals
  { day: 36, week: 6, phase: "Java – Fundamentals", topic: "Java introduction, JDK, JRE, JVM and setup", practicalTask: "Run Hello World", expectedOutput: "Working Java project", plannedHours: 2.75 },
  { day: 37, week: 6, phase: "Java – Fundamentals", topic: "Variables, primitive data types and casting", practicalTask: "Write 15 variable-based programs", expectedOutput: "15 programs", plannedHours: 2.75 },
  { day: 38, week: 6, phase: "Java – Fundamentals", topic: "Operators and expressions", practicalTask: "Solve 15 operator problems", expectedOutput: "15 solutions", plannedHours: 2.75 },
  { day: 39, week: 6, phase: "Java – Fundamentals", topic: "if, else, switch and nested conditions", practicalTask: "Write 10 conditional programs", expectedOutput: "10 programs", plannedHours: 2.75 },
  { day: 40, week: 6, phase: "Java – Fundamentals", topic: "for, while and do-while loops", practicalTask: "Write 15 loop programs", expectedOutput: "15 programs", plannedHours: 2.75 },
  { day: 41, week: 6, phase: "Java – Fundamentals", topic: "Arrays – one-dimensional and two-dimensional", practicalTask: "Solve 10 array problems", expectedOutput: "10 solutions", plannedHours: 2.75 },
  { day: 42, week: 6, phase: "Java – Fundamentals", topic: "Java fundamentals revision", practicalTask: "Complete 25 MCQs and five coding problems", expectedOutput: "Quiz and code score", plannedHours: 2.75 },

  // Week 7: Java – OOP & Core Concepts
  { day: 43, week: 7, phase: "Java – OOP & Core Concepts", topic: "Classes, objects, methods and constructors", practicalTask: "Create Student and Employee classes", expectedOutput: "Two Java classes", plannedHours: 2.75 },
  { day: 44, week: 7, phase: "Java – OOP & Core Concepts", topic: "Method overloading, static keyword and anonymous objects", practicalTask: "Write OOP examples", expectedOutput: "OOP practice files", plannedHours: 2.75 },
  { day: 45, week: 7, phase: "Java – OOP & Core Concepts", topic: "Inheritance and types of inheritance", practicalTask: "Implement inheritance examples", expectedOutput: "Inheritance programs", plannedHours: 2.75 },
  { day: 46, week: 7, phase: "Java – OOP & Core Concepts", topic: "Method overriding and polymorphism", practicalTask: "Implement runtime polymorphism", expectedOutput: "Polymorphism programs", plannedHours: 2.75 },
  { day: 47, week: 7, phase: "Java – OOP & Core Concepts", topic: "Encapsulation, abstraction, abstract class and interface", practicalTask: "Create a banking example", expectedOutput: "Banking example", plannedHours: 2.75 },
  { day: 48, week: 7, phase: "Java – OOP & Core Concepts", topic: "this, super, final, access modifiers and packages", practicalTask: "Implement examples", expectedOutput: "Java practice files", plannedHours: 2.75 },
  { day: 49, week: 7, phase: "Java – OOP & Core Concepts", topic: "Exception handling, Strings and Collections introduction", practicalTask: "Write 10 Java programs", expectedOutput: "10 programs and assessment", plannedHours: 2.75 },

  // Week 8: Selenium – Introduction & Setup
  { day: 50, week: 8, phase: "Selenium – Introduction & Setup", topic: "Automation testing introduction and Selenium overview", practicalTask: "Compare manual and automated testing", expectedOutput: "Comparison notes", plannedHours: 2.75 },
  { day: 51, week: 8, phase: "Selenium – Introduction & Setup", topic: "Selenium components and WebDriver architecture", practicalTask: "Draw Selenium architecture", expectedOutput: "Architecture diagram", plannedHours: 2.75 },
  { day: 52, week: 8, phase: "Selenium – Introduction & Setup", topic: "Java, Selenium and IDE setup", practicalTask: "Configure a Selenium project", expectedOutput: "Configured project", plannedHours: 2.75 },
  { day: 53, week: 8, phase: "Selenium – Introduction & Setup", topic: "Browser drivers and browser configuration", practicalTask: "Launch Chrome using Selenium", expectedOutput: "Browser launch script", plannedHours: 2.75 },
  { day: 54, week: 8, phase: "Selenium – Introduction & Setup", topic: "WebDriver commands – get, title and URL", practicalTask: "Write browser command script", expectedOutput: "Working script", plannedHours: 2.75 },
  { day: 55, week: 8, phase: "Selenium – Introduction & Setup", topic: "findElement, findElements, sendKeys, click and getText", practicalTask: "Automate a search flow", expectedOutput: "Search automation script", plannedHours: 2.75 },
  { day: 56, week: 8, phase: "Selenium – Introduction & Setup", topic: "Selenium fundamentals revision", practicalTask: "Create a small browser automation test", expectedOutput: "Mini test and review", plannedHours: 2.75 },

  // Week 9: Selenium – Locators & Waits
  { day: 57, week: 9, phase: "Selenium – Locators & Waits", topic: "Locators – ID, name and className", practicalTask: "Locate elements on a website", expectedOutput: "Locator practice", plannedHours: 2.75 },
  { day: 58, week: 9, phase: "Selenium – Locators & Waits", topic: "tagName, LinkText and PartialLinkText", practicalTask: "Automate navigation links", expectedOutput: "Navigation test", plannedHours: 2.75 },
  { day: 59, week: 9, phase: "Selenium – Locators & Waits", topic: "XPath fundamentals", practicalTask: "Write 15 XPath expressions", expectedOutput: "15 XPath locators", plannedHours: 2.75 },
  { day: 60, week: 9, phase: "Selenium – Locators & Waits", topic: "Advanced XPath – contains, text, starts-with and axes", practicalTask: "Handle dynamic elements", expectedOutput: "Advanced XPath sheet", plannedHours: 2.75 },
  { day: 61, week: 9, phase: "Selenium – Locators & Waits", topic: "CSS Selectors", practicalTask: "Write 15 CSS selectors", expectedOutput: "15 CSS locators", plannedHours: 2.75 },
  { day: 62, week: 9, phase: "Selenium – Locators & Waits", topic: "Implicit, Explicit and Fluent Waits", practicalTask: "Handle delayed elements", expectedOutput: "Wait demonstration", plannedHours: 2.75 },
  { day: 63, week: 9, phase: "Selenium – Locators & Waits", topic: "Locator assessment", practicalTask: "Complete 20 locator exercises", expectedOutput: "Locator assessment", plannedHours: 2.75 },

  // Week 10: Selenium – Web Element Handling
  { day: 64, week: 10, phase: "Selenium – Web Element Handling", topic: "Dropdown handling", practicalTask: "Automate dropdown selection", expectedOutput: "Dropdown test", plannedHours: 2.75 },
  { day: 65, week: 10, phase: "Selenium – Web Element Handling", topic: "Alerts and confirmation pop-ups", practicalTask: "Handle browser alerts", expectedOutput: "Alert test", plannedHours: 2.75 },
  { day: 66, week: 10, phase: "Selenium – Web Element Handling", topic: "Frames and iFrames", practicalTask: "Automate an iframe form", expectedOutput: "Frame test", plannedHours: 2.75 },
  { day: 67, week: 10, phase: "Selenium – Web Element Handling", topic: "Multiple windows and browser tabs", practicalTask: "Switch between windows", expectedOutput: "Window-handling test", plannedHours: 2.75 },
  { day: 68, week: 10, phase: "Selenium – Web Element Handling", topic: "Actions class and mouse movements", practicalTask: "Perform hover and right-click", expectedOutput: "Actions demonstration", plannedHours: 2.75 },
  { day: 69, week: 10, phase: "Selenium – Web Element Handling", topic: "Keyboard events and JavaScript Executor", practicalTask: "Automate keyboard interactions", expectedOutput: "Interaction script", plannedHours: 2.75 },
  { day: 70, week: 10, phase: "Selenium – Web Element Handling", topic: "File upload, screenshots and exception handling", practicalTask: "Upload a file and capture screenshot", expectedOutput: "Upload test and screenshot", plannedHours: 2.75 },

  // Week 11: Selenium – Practical & Assessment
  { day: 71, week: 11, phase: "Selenium – Practical & Assessment", topic: "Cross-browser testing", practicalTask: "Run a script in multiple browsers", expectedOutput: "Browser execution results", plannedHours: 2.75 },
  { day: 72, week: 11, phase: "Selenium – Practical & Assessment", topic: "Headless browser testing and browser options", practicalTask: "Execute a headless test", expectedOutput: "Headless test result", plannedHours: 2.75 },
  { day: 73, week: 11, phase: "Selenium – Practical & Assessment", topic: "Dynamic elements and stale element handling", practicalTask: "Automate a dynamic webpage", expectedOutput: "Dynamic element test", plannedHours: 2.75 },
  { day: 74, week: 11, phase: "Selenium – Practical & Assessment", topic: "Selenium debugging and error handling", practicalTask: "Fix five intentionally broken scripts", expectedOutput: "Fixed scripts", plannedHours: 2.75 },
  { day: 75, week: 11, phase: "Selenium – Practical & Assessment", topic: "End-to-end login and registration automation", practicalTask: "Build a test flow", expectedOutput: "Login and registration suite", plannedHours: 2.75 },
  { day: 76, week: 11, phase: "Selenium – Practical & Assessment", topic: "Selenium mini-project", practicalTask: "Automate search, product and cart flows", expectedOutput: "Mini-project repository", plannedHours: 2.75 },
  { day: 77, week: 11, phase: "Selenium – Practical & Assessment", topic: "Selenium examination", practicalTask: "Complete MCQs, coding tasks and project review", expectedOutput: "Phase 4 assessment", plannedHours: 2.75 },

  // Week 12: TestNG – Fundamentals
  { day: 78, week: 12, phase: "TestNG – Fundamentals", topic: "TestNG introduction and installation", practicalTask: "Configure TestNG", expectedOutput: "TestNG project", plannedHours: 2.75 },
  { day: 79, week: 12, phase: "TestNG – Fundamentals", topic: "TestNG annotations", practicalTask: "Create annotated test classes", expectedOutput: "Annotation examples", plannedHours: 2.75 },
  { day: 80, week: 12, phase: "TestNG – Fundamentals", topic: "@Test and execution priority", practicalTask: "Execute multiple tests", expectedOutput: "Test execution output", plannedHours: 2.75 },
  { day: 81, week: 12, phase: "TestNG – Fundamentals", topic: "TestNG assertions", practicalTask: "Write validation tests", expectedOutput: "Assertion tests", plannedHours: 2.75 },
  { day: 82, week: 12, phase: "TestNG – Fundamentals", topic: "TestNG XML and suite execution", practicalTask: "Create testng.xml", expectedOutput: "Suite configuration", plannedHours: 2.75 },
  { day: 83, week: 12, phase: "TestNG – Fundamentals", topic: "TestNG reports and execution results", practicalTask: "Generate reports", expectedOutput: "Test report", plannedHours: 2.75 },
  { day: 84, week: 12, phase: "TestNG – Fundamentals", topic: "TestNG assessment", practicalTask: "Build a small TestNG suite", expectedOutput: "TestNG mini-suite", plannedHours: 2.75 },

  // Week 13: TestNG – Advanced
  { day: 85, week: 13, phase: "TestNG – Advanced", topic: "Parameters and @Parameters", practicalTask: "Pass browser configuration", expectedOutput: "Parameterized test", plannedHours: 2.75 },
  { day: 86, week: 13, phase: "TestNG – Advanced", topic: "DataProvider", practicalTask: "Run login tests with multiple users", expectedOutput: "Data-driven tests", plannedHours: 2.75 },
  { day: 87, week: 13, phase: "TestNG – Advanced", topic: "Grouping test cases", practicalTask: "Separate smoke and regression tests", expectedOutput: "Grouped suite", plannedHours: 2.75 },
  { day: 88, week: 13, phase: "TestNG – Advanced", topic: "Test dependencies", practicalTask: "Implement dependent test methods", expectedOutput: "Dependency examples", plannedHours: 2.75 },
  { day: 89, week: 13, phase: "TestNG – Advanced", topic: "TestNG Listeners", practicalTask: "Capture test execution events", expectedOutput: "Listener implementation", plannedHours: 2.75 },
  { day: 90, week: 13, phase: "TestNG – Advanced", topic: "Parallel testing", practicalTask: "Execute tests in parallel", expectedOutput: "Parallel run results", plannedHours: 2.75 },
  { day: 91, week: 13, phase: "TestNG – Advanced", topic: "TestNG practical assessment", practicalTask: "Create a data-driven test suite", expectedOutput: "Assessment project", plannedHours: 2.75 },

  // Week 14: Maven & Page Object Model
  { day: 92, week: 14, phase: "Maven & Page Object Model", topic: "Maven introduction and installation", practicalTask: "Configure Maven", expectedOutput: "Maven project", plannedHours: 2.75 },
  { day: 93, week: 14, phase: "Maven & Page Object Model", topic: "Maven architecture and lifecycle", practicalTask: "Explore validate, compile, test and package", expectedOutput: "Lifecycle notes", plannedHours: 2.75 },
  { day: 94, week: 14, phase: "Maven & Page Object Model", topic: "pom.xml and dependency management", practicalTask: "Add Selenium and TestNG dependencies", expectedOutput: "Configured pom.xml", plannedHours: 2.75 },
  { day: 95, week: 14, phase: "Maven & Page Object Model", topic: "Maven build commands", practicalTask: "Execute tests using Maven", expectedOutput: "Maven test output", plannedHours: 2.75 },
  { day: 96, week: 14, phase: "Maven & Page Object Model", topic: "Page Object Model introduction", practicalTask: "Understand framework structure", expectedOutput: "POM diagram", plannedHours: 2.75 },
  { day: 97, week: 14, phase: "Maven & Page Object Model", topic: "Page classes, locators and reusable methods", practicalTask: "Create LoginPage", expectedOutput: "LoginPage class", plannedHours: 2.75 },
  { day: 98, week: 14, phase: "Maven & Page Object Model", topic: "Maven + POM assessment", practicalTask: "Build a basic POM project", expectedOutput: "POM mini-project", plannedHours: 2.75 },

  // Week 15: Framework Development
  { day: 99, week: 15, phase: "Framework Development", topic: "Framework architecture and folder structure", practicalTask: "Create framework directories", expectedOutput: "Framework skeleton", plannedHours: 2.75 },
  { day: 100, week: 15, phase: "Framework Development", topic: "BaseTest, WebDriver setup and teardown", practicalTask: "Create reusable setup", expectedOutput: "BaseTest implementation", plannedHours: 2.75 },
  { day: 101, week: 15, phase: "Framework Development", topic: "Configuration files and test data management", practicalTask: "Create config.properties", expectedOutput: "Configuration and test data", plannedHours: 2.75 },
  { day: 102, week: 15, phase: "Framework Development", topic: "Logging and reporting", practicalTask: "Integrate logging and reports", expectedOutput: "Logging/report output", plannedHours: 2.75 },
  { day: 103, week: 15, phase: "Framework Development", topic: "Screenshots on failure and exception handling", practicalTask: "Capture failure screenshots", expectedOutput: "Failure evidence", plannedHours: 2.75 },
  { day: 104, week: 15, phase: "Framework Development", topic: "Hybrid framework design and implementation", practicalTask: "Integrate POM and TestNG", expectedOutput: "Hybrid framework", plannedHours: 2.75 },
  { day: 105, week: 15, phase: "Framework Development", topic: "Framework assessment", practicalTask: "Complete Selenium framework mini-project", expectedOutput: "Framework repository", plannedHours: 2.75 },

  // Week 16: JavaScript & Playwright Setup
  { day: 106, week: 16, phase: "JavaScript & Playwright Setup", topic: "JavaScript introduction, variables and data types", practicalTask: "Write basic JS programs", expectedOutput: "JS practice files", plannedHours: 2.75 },
  { day: 107, week: 16, phase: "JavaScript & Playwright Setup", topic: "Operators, conditions and loops", practicalTask: "Solve 10 JS problems", expectedOutput: "10 solutions", plannedHours: 2.75 },
  { day: 108, week: 16, phase: "JavaScript & Playwright Setup", topic: "Functions, arrow functions and scope", practicalTask: "Create reusable functions", expectedOutput: "Function examples", plannedHours: 2.75 },
  { day: 109, week: 16, phase: "JavaScript & Playwright Setup", topic: "Arrays, objects and array methods", practicalTask: "Write array/object programs", expectedOutput: "JS exercises", plannedHours: 2.75 },
  { day: 110, week: 16, phase: "JavaScript & Playwright Setup", topic: "Promises, async and await", practicalTask: "Practise asynchronous JavaScript", expectedOutput: "Async examples", plannedHours: 2.75 },
  { day: 111, week: 16, phase: "JavaScript & Playwright Setup", topic: "Node.js, npm and package.json", practicalTask: "Install Node.js and create project", expectedOutput: "Node project", plannedHours: 2.75 },
  { day: 112, week: 16, phase: "JavaScript & Playwright Setup", topic: "JavaScript revision and assessment", practicalTask: "Complete 20 JS exercises", expectedOutput: "JS assessment", plannedHours: 2.75 },

  // Week 17: Playwright – Fundamentals
  { day: 113, week: 17, phase: "Playwright – Fundamentals", topic: "Automation introduction; Playwright vs Selenium vs Cypress", practicalTask: "Compare tools", expectedOutput: "Comparison notes", plannedHours: 2.75 },
  { day: 114, week: 17, phase: "Playwright – Fundamentals", topic: "Playwright installation and project creation", practicalTask: "Install Playwright", expectedOutput: "Configured project", plannedHours: 2.75 },
  { day: 115, week: 17, phase: "Playwright – Fundamentals", topic: "Project structure, tests and playwright.config", practicalTask: "Inspect project files", expectedOutput: "Configuration notes", plannedHours: 2.75 },
  { day: 116, week: 17, phase: "Playwright – Fundamentals", topic: "First Playwright test – test() and expect()", practicalTask: "Create first test", expectedOutput: "Passing test", plannedHours: 2.75 },
  { day: 117, week: 17, phase: "Playwright – Fundamentals", topic: "Browser, Page and BrowserContext", practicalTask: "Launch browser and create contexts", expectedOutput: "Browser-context example", plannedHours: 2.75 },
  { day: 118, week: 17, phase: "Playwright – Fundamentals", topic: "Navigation, URL and page title validation", practicalTask: "Automate page checks", expectedOutput: "Navigation tests", plannedHours: 2.75 },
  { day: 119, week: 17, phase: "Playwright – Fundamentals", topic: "Playwright fundamentals assessment", practicalTask: "Create five basic tests", expectedOutput: "Five-test suite", plannedHours: 2.75 },

  // Week 18: Playwright – Locators & Actions
  { day: 120, week: 18, phase: "Playwright – Locators & Actions", topic: "getByText() and getByRole()", practicalTask: "Locate and interact with elements", expectedOutput: "Locator tests", plannedHours: 2.75 },
  { day: 121, week: 18, phase: "Playwright – Locators & Actions", topic: "getByLabel() and getByPlaceholder()", practicalTask: "Automate form inputs", expectedOutput: "Form tests", plannedHours: 2.75 },
  { day: 122, week: 18, phase: "Playwright – Locators & Actions", topic: "CSS selectors and XPath", practicalTask: "Practise locators", expectedOutput: "Locator worksheet", plannedHours: 2.75 },
  { day: 123, week: 18, phase: "Playwright – Locators & Actions", topic: "click(), fill(), type() and clear()", practicalTask: "Automate login forms", expectedOutput: "Login form test", plannedHours: 2.75 },
  { day: 124, week: 18, phase: "Playwright – Locators & Actions", topic: "Check, uncheck, hover, double-click and right-click", practicalTask: "Automate user actions", expectedOutput: "Action tests", plannedHours: 2.75 },
  { day: 125, week: 18, phase: "Playwright – Locators & Actions", topic: "Dropdowns and auto-suggest dropdowns", practicalTask: "Test selection workflows", expectedOutput: "Dropdown tests", plannedHours: 2.75 },
  { day: 126, week: 18, phase: "Playwright – Locators & Actions", topic: "Locator and action assessment", practicalTask: "Build form automation tests", expectedOutput: "Form automation suite", plannedHours: 2.75 },

  // Week 19: Playwright – Advanced Elements
  { day: 127, week: 19, phase: "Playwright – Advanced Elements", topic: "Alerts and dialogs", practicalTask: "Handle alert and confirmation dialogs", expectedOutput: "Dialog tests", plannedHours: 2.75 },
  { day: 128, week: 19, phase: "Playwright – Advanced Elements", topic: "Frames and iFrames", practicalTask: "Automate iframe content", expectedOutput: "Frame tests", plannedHours: 2.75 },
  { day: 129, week: 19, phase: "Playwright – Advanced Elements", topic: "Multiple tabs and windows", practicalTask: "Switch between pages", expectedOutput: "Multi-page tests", plannedHours: 2.75 },
  { day: 130, week: 19, phase: "Playwright – Advanced Elements", topic: "File upload and download", practicalTask: "Automate file handling", expectedOutput: "File tests", plannedHours: 2.75 },
  { day: 131, week: 19, phase: "Playwright – Advanced Elements", topic: "Assertions – hard and soft assertions", practicalTask: "Validate success and error messages", expectedOutput: "Assertion tests", plannedHours: 2.75 },
  { day: 132, week: 19, phase: "Playwright – Advanced Elements", topic: "Auto-waiting and explicit waits", practicalTask: "Handle delayed elements", expectedOutput: "Wait tests", plannedHours: 2.75 },
  { day: 133, week: 19, phase: "Playwright – Advanced Elements", topic: "Timeout handling and debugging", practicalTask: "Fix timeout failures", expectedOutput: "Debugging notes", plannedHours: 2.75 },

  // Week 20: Playwright – Framework & Project
  { day: 134, week: 20, phase: "Playwright – Framework & Project", topic: "Screenshots and videos", practicalTask: "Capture failure evidence", expectedOutput: "Screenshot/video evidence", plannedHours: 2.75 },
  { day: 135, week: 20, phase: "Playwright – Framework & Project", topic: "Page Object Model", practicalTask: "Create LoginPage class", expectedOutput: "Page object", plannedHours: 2.75 },
  { day: 136, week: 20, phase: "Playwright – Framework & Project", topic: "Reusability and clean test design", practicalTask: "Build reusable page methods", expectedOutput: "Reusable framework", plannedHours: 2.75 },
  { day: 137, week: 20, phase: "Playwright – Framework & Project", topic: "Data-driven testing and JSON test data", practicalTask: "Test multiple user accounts", expectedOutput: "JSON-driven tests", plannedHours: 2.75 },
  { day: 138, week: 20, phase: "Playwright – Framework & Project", topic: "Login, dashboard and logout automation", practicalTask: "Create end-to-end tests", expectedOutput: "E2E suite", plannedHours: 2.75 },
  { day: 139, week: 20, phase: "Playwright – Framework & Project", topic: "AI for Playwright – script generation, locators and debugging", practicalTask: "Use AI to improve a test", expectedOutput: "AI-assisted test and review", plannedHours: 2.75 },
  { day: 140, week: 20, phase: "Playwright – Framework & Project", topic: "Playwright examination", practicalTask: "Complete Playwright mini-project", expectedOutput: "Playwright project", plannedHours: 2.75 },

  // Week 21: Git, GitHub & CI/CD Basics
  { day: 141, week: 21, phase: "Git, GitHub & CI/CD Basics", topic: "Git fundamentals and version control", practicalTask: "Install Git", expectedOutput: "Git installation", plannedHours: 2.75 },
  { day: 142, week: 21, phase: "Git, GitHub & CI/CD Basics", topic: "Git commands – init, add, commit, status, log", practicalTask: "Create local repository", expectedOutput: "Git command practice", plannedHours: 2.75 },
  { day: 143, week: 21, phase: "Git, GitHub & CI/CD Basics", topic: "GitHub, push, pull and clone", practicalTask: "Upload Selenium project", expectedOutput: "GitHub repository", plannedHours: 2.75 },
  { day: 144, week: 21, phase: "Git, GitHub & CI/CD Basics", topic: "Branching, merging and pull requests", practicalTask: "Practise Git branching", expectedOutput: "Branch and merge exercise", plannedHours: 2.75 },
  { day: 145, week: 21, phase: "Git, GitHub & CI/CD Basics", topic: "CI/CD fundamentals and CI vs CD", practicalTask: "Draw CI/CD workflow", expectedOutput: "CI/CD diagram", plannedHours: 2.75 },
  { day: 146, week: 21, phase: "Git, GitHub & CI/CD Basics", topic: "Jenkins introduction and architecture", practicalTask: "Understand Jenkins components", expectedOutput: "Jenkins architecture notes", plannedHours: 2.75 },
  { day: 147, week: 21, phase: "Git, GitHub & CI/CD Basics", topic: "Weekly assessment", practicalTask: "Push a project and explain CI/CD", expectedOutput: "GitHub and CI/CD review", plannedHours: 2.75 },

  // Week 22: Jenkins Integration
  { day: 148, week: 22, phase: "Jenkins Integration", topic: "Jenkins installation and dashboard", practicalTask: "Install Jenkins", expectedOutput: "Working Jenkins instance", plannedHours: 2.75 },
  { day: 149, week: 22, phase: "Jenkins Integration", topic: "Jenkins plugins and configuration", practicalTask: "Configure required plugins", expectedOutput: "Plugin configuration", plannedHours: 2.75 },
  { day: 150, week: 22, phase: "Jenkins Integration", topic: "Java and Maven configuration in Jenkins", practicalTask: "Configure Selenium environment", expectedOutput: "Configured tools", plannedHours: 2.75 },
  { day: 151, week: 22, phase: "Jenkins Integration", topic: "GitHub repository integration", practicalTask: "Connect GitHub to Jenkins", expectedOutput: "Connected repository", plannedHours: 2.75 },
  { day: 152, week: 22, phase: "Jenkins Integration", topic: "Running Selenium tests using Jenkins", practicalTask: "Execute Maven test command", expectedOutput: "Selenium Jenkins build", plannedHours: 2.75 },
  { day: 153, week: 22, phase: "Jenkins Integration", topic: "Node.js and Playwright setup in Jenkins", practicalTask: "Configure Playwright environment", expectedOutput: "Playwright Jenkins setup", plannedHours: 2.75 },
  { day: 154, week: 22, phase: "Jenkins Integration", topic: "Running Playwright tests in Jenkins", practicalTask: "Execute Playwright suite", expectedOutput: "Playwright Jenkins build", plannedHours: 2.75 },

  // Week 23: Jenkins Pipelines & Reporting
  { day: 155, week: 23, phase: "Jenkins Pipelines & Reporting", topic: "Jenkins pipeline introduction and Jenkinsfile", practicalTask: "Create Jenkinsfile", expectedOutput: "Jenkinsfile", plannedHours: 2.75 },
  { day: 156, week: 23, phase: "Jenkins Pipelines & Reporting", topic: "Declarative pipeline – stages and steps", practicalTask: "Build a pipeline", expectedOutput: "Declarative pipeline", plannedHours: 2.75 },
  { day: 157, week: 23, phase: "Jenkins Pipelines & Reporting", topic: "GitHub Webhooks", practicalTask: "Trigger builds on code push", expectedOutput: "Webhook trigger", plannedHours: 2.75 },
  { day: 158, week: 23, phase: "Jenkins Pipelines & Reporting", topic: "Scheduled builds using cron", practicalTask: "Schedule test execution", expectedOutput: "Scheduled build", plannedHours: 2.75 },
  { day: 159, week: 23, phase: "Jenkins Pipelines & Reporting", topic: "Parallel execution and cross-browser testing", practicalTask: "Run browser tests", expectedOutput: "Cross-browser results", plannedHours: 2.75 },
  { day: 160, week: 23, phase: "Jenkins Pipelines & Reporting", topic: "TestNG, Extent and HTML reports; screenshots and notifications", practicalTask: "Configure reports", expectedOutput: "Published reports", plannedHours: 2.75 },
  { day: 161, week: 23, phase: "Jenkins Pipelines & Reporting", topic: "CI/CD assessment", practicalTask: "Execute a complete automated pipeline", expectedOutput: "End-to-end pipeline", plannedHours: 2.75 },

  // Week 24: Final Project – Manual & Selenium
  { day: 162, week: 24, phase: "Final Project – Manual & Selenium", topic: "Project requirements and test planning", practicalTask: "Select e-commerce application", expectedOutput: "Project plan", plannedHours: 2.75 },
  { day: 163, week: 24, phase: "Final Project – Manual & Selenium", topic: "Manual test scenarios and test cases", practicalTask: "Write 40 test cases", expectedOutput: "Test case document", plannedHours: 2.75 },
  { day: 164, week: 24, phase: "Final Project – Manual & Selenium", topic: "Defect reporting and RTM", practicalTask: "Prepare bug reports and RTM", expectedOutput: "Defect and RTM documents", plannedHours: 2.75 },
  { day: 165, week: 24, phase: "Final Project – Manual & Selenium", topic: "Selenium framework architecture", practicalTask: "Design project structure", expectedOutput: "Architecture diagram", plannedHours: 2.75 },
  { day: 166, week: 24, phase: "Final Project – Manual & Selenium", topic: "Login, registration and navigation automation", practicalTask: "Implement scripts", expectedOutput: "Automated test flows", plannedHours: 2.75 },
  { day: 167, week: 24, phase: "Final Project – Manual & Selenium", topic: "Product search, cart and checkout automation", practicalTask: "Implement workflows", expectedOutput: "Checkout tests", plannedHours: 2.75 },
  { day: 168, week: 24, phase: "Final Project – Manual & Selenium", topic: "Selenium project review", practicalTask: "Execute tests and fix failures", expectedOutput: "Reviewed Selenium project", plannedHours: 2.75 },

  // Week 25: Final Project – Playwright & Jenkins
  { day: 169, week: 25, phase: "Final Project – Playwright & Jenkins", topic: "Playwright project requirements and architecture", practicalTask: "Design framework", expectedOutput: "Project plan", plannedHours: 2.75 },
  { day: 170, week: 25, phase: "Final Project – Playwright & Jenkins", topic: "Page Object Model implementation", practicalTask: "Create page classes", expectedOutput: "Page object structure", plannedHours: 2.75 },
  { day: 171, week: 25, phase: "Final Project – Playwright & Jenkins", topic: "Login and registration tests", practicalTask: "Implement scripts", expectedOutput: "Authentication suite", plannedHours: 2.75 },
  { day: 172, week: 25, phase: "Final Project – Playwright & Jenkins", topic: "Search, product and cart testing", practicalTask: "Implement workflows", expectedOutput: "Shopping workflow tests", plannedHours: 2.75 },
  { day: 173, week: 25, phase: "Final Project – Playwright & Jenkins", topic: "Data-driven testing and reporting", practicalTask: "Integrate test data", expectedOutput: "Data-driven report", plannedHours: 2.75 },
  { day: 174, week: 25, phase: "Final Project – Playwright & Jenkins", topic: "Jenkins CI/CD integration", practicalTask: "Configure pipeline", expectedOutput: "Automated pipeline", plannedHours: 2.75 },
  { day: 175, week: 25, phase: "Final Project – Playwright & Jenkins", topic: "Final Playwright assessment", practicalTask: "Execute full test suite", expectedOutput: "Reviewed Playwright project", plannedHours: 2.75 },

  // Week 26: Interview & Job Preparation
  { day: 176, week: 26, phase: "Interview & Job Preparation", topic: "Manual Testing interview preparation", practicalTask: "Answer 30 questions", expectedOutput: "Interview notes", plannedHours: 2.75 },
  { day: 177, week: 26, phase: "Interview & Job Preparation", topic: "Java and OOP interview preparation", practicalTask: "Solve five coding questions", expectedOutput: "Coding solutions", plannedHours: 2.75 },
  { day: 178, week: 26, phase: "Interview & Job Preparation", topic: "Selenium and TestNG interview preparation", practicalTask: "Answer 30 questions", expectedOutput: "Interview notes", plannedHours: 2.75 },
  { day: 179, week: 26, phase: "Interview & Job Preparation", topic: "Playwright interview preparation", practicalTask: "Answer 25 questions", expectedOutput: "Interview notes", plannedHours: 2.75 },
  { day: 180, week: 26, phase: "Interview & Job Preparation", topic: "API Testing and SQL interview preparation", practicalTask: "Solve API and SQL questions", expectedOutput: "Solved assessment", plannedHours: 2.75 },
  { day: 181, week: 26, phase: "Interview & Job Preparation", topic: "Jenkins, Git and CI/CD interview preparation", practicalTask: "Explain your pipeline", expectedOutput: "Pipeline explanation", plannedHours: 2.75 },
  { day: 182, week: 26, phase: "Interview & Job Preparation", topic: "Complete mock interview", practicalTask: "Practical, technical and project presentation", expectedOutput: "Mock interview score", plannedHours: 2.75 },
];

export function buildTesting182Roadmap(
  userId: string,
  roadmapId: string,
  startDateStr: string = "2026-12-01"
): {
  roadmapDays: RoadmapDay[];
  weeklyMilestones: WeeklyMilestone[];
} {
  const STATIC_ISO = "2026-12-01T00:00:00.000Z";
  const baseDate = new Date(`${startDateStr}T00:00:00.000Z`);

  const weeklyMilestones: WeeklyMilestone[] = SOFTWARE_TESTING_26_WEEKS.map((w) => {
    const weekTarget = new Date(baseDate);
    weekTarget.setUTCDate(weekTarget.getUTCDate() + w.endDay - 1);
    return {
      id: `wm-st-${w.week}-${userId}`,
      roadmap_id: roadmapId,
      user_id: userId,
      week_number: w.week,
      title: w.phase,
      description: `Days ${w.startDay}–${w.endDay} • Weekly target across 7 structured learning days.`,
      status: "pending",
      target_date: weekTarget.toISOString().split("T")[0],
    };
  });

  const roadmapDays: RoadmapDay[] = SOFTWARE_TESTING_182_ROWS.map((row) => {
    const target = new Date(baseDate);
    target.setUTCDate(target.getUTCDate() + row.day - 1);
    const targetDateStr = target.toISOString().split("T")[0];

    const isAssessmentOrProject =
      row.day % 7 === 0 ||
      row.topic.toLowerCase().includes("project") ||
      row.topic.toLowerCase().includes("examination") ||
      row.topic.toLowerCase().includes("mock interview");

    return {
      id: `rd-st-${row.day}-${userId}`,
      roadmap_id: roadmapId,
      user_id: userId,
      day_number: row.day,
      week_number: row.week,
      target_date: targetDateStr,
      title: `Day ${row.day}: ${row.topic}`,
      subject: row.phase,
      description: `Practical Task: ${row.practicalTask} | Expected Output: ${row.expectedOutput}`,
      practical_task: row.practicalTask,
      expected_output: row.expectedOutput,
      planned_hours: row.plannedHours,
      priority: isAssessmentOrProject ? "high" : "medium",
      status: "not_started",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    };
  });

  return { roadmapDays, weeklyMilestones };
}
