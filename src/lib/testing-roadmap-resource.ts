export interface TestingDayEntry {
  day: number;
  study: string;
  task: string;
}

export interface TestingWeekEntry {
  weekNumber: number;
  title: string;
  milestone?: string;
  extraNotes?: string[];
  days: TestingDayEntry[];
}

export interface TestingPhaseEntry {
  phaseNumber: number;
  title: string;
  dayRange: string;
  weekRange: string;
  goal: string;
  expectedOutput?: string;
  references: string[];
  weeks: TestingWeekEntry[];
}

export const TESTING_ROADMAP_182_GUIDE = {
  title: "Complete Software Testing Roadmap – Day 1 to Day 182",
  level: "Beginner to Advanced",
  durationSummary: "26 Weeks • 182 Days • 2–3 hrs Daily Study • 9+ Portfolio Projects",
  subtitle:
    "Complete daily learning timetable based on all three Payilagam PDFs. Every day has a specific topic, practical activity and expected outcome.",
  sequence: [
    "Manual Testing",
    "API Testing & SQL",
    "Java",
    "Selenium",
    "TestNG & Framework",
    "Playwright",
    "Jenkins & CI/CD",
    "Projects & Interviews",
  ],
  dailyTimetable: [
    { session: "Session 1", activity: "Learn concepts", duration: "45 min" },
    { session: "Session 2", activity: "Practical implementation", duration: "75 min" },
    { session: "Session 3", activity: "Exercises / assignment", duration: "30 min" },
    { session: "Session 4", activity: "Revision", duration: "15 min" },
  ],
  timetableTotal: "2 hr 45 min",
  sundayNote: "Sunday or your seventh study day: weekly revision, assessment and pending work.",
  phases: [
    {
      phaseNumber: 1,
      title: "PHASE 1 – MANUAL TESTING",
      dayRange: "Days 1–28",
      weekRange: "Weeks 1–4",
      goal: "Understand how software testing works, write test cases, identify defects and perform manual testing independently.",
      expectedOutput:
        "A manual testing portfolio containing test scenarios, test cases, bug reports, test plan and execution report.",
      references: [
        "What is a Test Script | Testpad",
        "Atlassian Developer Solutions | Atlassian",
        "The Ultimate Guide to Usability Testing",
      ],
      weeks: [
        {
          weekNumber: 1,
          title: "Week 1 – Software Testing Fundamentals",
          milestone: "Explain the software development and testing life cycles independently.",
          days: [
            { day: 1, study: "Introduction to Software, Software Testing and its importance", task: "Identify 10 possible defects in a website" },
            { day: 2, study: "Why testing is necessary, objectives of testing", task: "Analyse real-world software failures" },
            { day: 3, study: "SDLC – Software Development Life Cycle", task: "Draw SDLC flow diagram" },
            { day: 4, study: "SDLC models – Waterfall, Agile and V-model", task: "Compare the models" },
            { day: 5, study: "STLC – Software Testing Life Cycle", task: "Draw STLC workflow" },
            { day: 6, study: "Verification vs Validation, QA vs QC vs Testing", task: "Write 10 differences with examples" },
            { day: 7, study: "Weekly revision and assessment", task: "25 MCQs + explain SDLC and STLC" },
          ],
        },
        {
          weekNumber: 2,
          title: "Week 2 – Testing Types",
          milestone: "Identify the correct testing type for different real-world scenarios.",
          days: [
            { day: 8, study: "Manual Testing vs Automation Testing", task: "Compare both approaches" },
            { day: 9, study: "Black Box Testing", task: "Test a login page without source code" },
            { day: 10, study: "White Box Testing", task: "Understand basic code paths and conditions" },
            { day: 11, study: "Grey Box Testing", task: "Test an application with partial internal knowledge" },
            { day: 12, study: "Functional Testing", task: "Test registration, login and search" },
            { day: 13, study: "Non-Functional Testing", task: "Explore usability, performance and compatibility" },
            { day: 14, study: "Testing types revision", task: "Prepare comparison chart + 25 MCQs" },
          ],
        },
        {
          weekNumber: 3,
          title: "Week 3 – Test Case Design Techniques",
          milestone: "Independently design test cases using all four techniques.",
          days: [
            { day: 15, study: "Test Scenario vs Test Case", task: "Write 15 test scenarios" },
            { day: 16, study: "Test Case structure and components", task: "Write 15 detailed test cases" },
            { day: 17, study: "Boundary Value Analysis (BVA)", task: "Solve 10 boundary-value examples" },
            { day: 18, study: "Equivalence Partitioning", task: "Create valid and invalid input groups" },
            { day: 19, study: "Decision Table Testing", task: "Test a login/discount rule using a decision table" },
            { day: 20, study: "State Transition Testing", task: "Create a login account lockout state diagram" },
            { day: 21, study: "Weekly practical assessment", task: "Write 25 test cases using different techniques" },
          ],
        },
        {
          weekNumber: 4,
          title: "Week 4 – Documentation, Agile and Real-Time Project",
          days: [
            { day: 22, study: "Test Plan and Test Strategy", task: "Create a sample test plan" },
            { day: 23, study: "Test Execution Report and RTM", task: "Prepare test execution report and traceability matrix" },
            { day: 24, study: "Bug Reporting, Bug Life Cycle", task: "Write 5 sample bug reports" },
            { day: 25, study: "Severity vs Priority, Retesting, Regression, Smoke and Sanity Testing", task: "Classify 15 testing scenarios" },
            { day: 26, study: "Agile and Scrum – Roles, Sprint Planning, Daily Standup", task: "Create a sample sprint workflow" },
            { day: 27, study: "Real-Time Manual Testing Project", task: "Test an e-commerce application" },
            { day: 28, study: "Phase 1 examination", task: "50 MCQs + practical testing + project review" },
          ],
        },
      ],
    },
    {
      phaseNumber: 2,
      title: "PHASE 2 – API TESTING AND SQL",
      dayRange: "Days 29–35",
      weekRange: "Week 5",
      goal: "Build API testing collections with positive/negative test cases and validate backend databases using SQL.",
      expectedOutput:
        "Note: Postman and SQL are additional industry modules supplementing the core supplied PDFs.",
      references: [
        "Group API requests with Postman Collections | Postman Docs",
        "SQL Editor | Beekeeper Studio",
        "How to use the Unity Catalog REST API | Unity Catalog",
      ],
      weeks: [
        {
          weekNumber: 5,
          title: "Week 5 – API Testing with Postman & SQL Basics",
          milestone: "Create an API testing collection with positive and negative test cases and practise SQL validation.",
          days: [
            { day: 29, study: "API fundamentals, Client-Server, REST API", task: "Understand request-response flow" },
            { day: 30, study: "HTTP methods – GET, POST, PUT, PATCH, DELETE", task: "Test different HTTP methods" },
            { day: 31, study: "HTTP status codes, headers, body and JSON", task: "Validate API responses" },
            { day: 32, study: "Postman installation, collections and environments", task: "Create your first Postman collection" },
            { day: 33, study: "API authentication, positive and negative testing", task: "Test authenticated and invalid requests" },
            { day: 34, study: "SQL basics – SELECT, WHERE, ORDER BY, INSERT, UPDATE, DELETE", task: "Execute 20 SQL queries" },
            { day: 35, study: "SQL JOIN, GROUP BY, aggregate functions and API assessment", task: "Validate sample database records" },
          ],
        },
      ],
    },
    {
      phaseNumber: 3,
      title: "PHASE 3 – JAVA PROGRAMMING FOR AUTOMATION",
      dayRange: "Days 36–49",
      weekRange: "Weeks 6–7",
      goal: "Become comfortable writing Java programs before using Selenium.",
      references: [
        "Afrasiab University",
        "OOPs Concept of Java. The Object Oriented programming… | by Bhavya shree P | Medium",
        "Java Collections Framework: The Ultimate Guide with Code, Benchmarks, and Diagrams | by inside Nikita's Mind | Medium",
      ],
      weeks: [
        {
          weekNumber: 6,
          title: "Week 6 – Java Fundamentals",
          days: [
            { day: 36, study: "Java introduction, JDK, JRE, JVM, installation and IDE setup", task: "Write and execute Hello World" },
            { day: 37, study: "Variables, primitive data types and type casting", task: "Write 15 variable-based programs" },
            { day: 38, study: "Operators and expressions", task: "Solve 15 operator problems" },
            { day: 39, study: "If, else, switch and nested conditions", task: "Write 10 conditional programs" },
            { day: 40, study: "For, while and do-while loops", task: "Write 15 loop programs" },
            { day: 41, study: "Arrays – one-dimensional and two-dimensional", task: "Solve 10 array problems" },
            { day: 42, study: "Java fundamentals revision", task: "25 Java MCQs + 5 coding problems" },
          ],
        },
        {
          weekNumber: 7,
          title: "Week 7 – Java OOP and Advanced Basics",
          milestone: "Write Java programs independently and understand the OOP concepts needed for Selenium.",
          extraNotes: [
            "Additional topics alongside these days: ArrayList, HashMap, HashSet",
            "StringBuilder, File handling, Basic Java Streams, Debugging and reading stack traces",
          ],
          days: [
            { day: 43, study: "Classes, objects, methods and constructors", task: "Create Student and Employee classes" },
            { day: 44, study: "Method overloading, static keyword and anonymous objects", task: "Write 10 OOP examples" },
            { day: 45, study: "Inheritance and types of inheritance", task: "Implement inheritance examples" },
            { day: 46, study: "Method overriding and polymorphism", task: "Implement runtime polymorphism" },
            { day: 47, study: "Encapsulation, abstraction, abstract class and interface", task: "Create a banking example" },
            { day: 48, study: "This, Super, Final, access modifiers and packages", task: "Implement examples" },
            { day: 49, study: "Exception handling, Strings and Collections introduction", task: "Write 10 Java programs + assessment" },
          ],
        },
      ],
    },
    {
      phaseNumber: 4,
      title: "PHASE 4 – SELENIUM WITH JAVA",
      dayRange: "Days 50–77",
      weekRange: "Weeks 8–11",
      goal: "Learn to automate real websites using Selenium WebDriver and Java.",
      references: [
        "What's New in Selenium 4: Essential Feature Highlights",
        "XPath and CSS Selectors in Selenium: A Comprehensive Java Guide | by Mohd Aatif Khan | Medium",
        "Selenium Webdriver Login Test Script - MySkillPoint",
      ],
      weeks: [
        {
          weekNumber: 8,
          title: "Week 8 – Selenium Introduction and Setup",
          days: [
            { day: 50, study: "Automation Testing introduction, why automation, Selenium introduction", task: "Compare manual and automated testing" },
            { day: 51, study: "Selenium components and WebDriver architecture", task: "Draw Selenium architecture" },
            { day: 52, study: "Java, Selenium and IDE setup using a modern IDE", task: "Configure your project" },
            { day: 53, study: "Browser drivers and browser configuration", task: "Launch Chrome using Selenium" },
            { day: 54, study: "WebDriver commands – get, getTitle, getCurrentUrl", task: "Write first browser automation script" },
            { day: 55, study: "findElement, findElements, sendKeys, click, getText", task: "Automate Google search" },
            { day: 56, study: "Selenium revision", task: "Create a small browser automation test" },
          ],
        },
        {
          weekNumber: 9,
          title: "Week 9 – Locators and Waits",
          days: [
            { day: 57, study: "Selenium locators – ID, name, className", task: "Locate elements on a website" },
            { day: 58, study: "TagName, LinkText, PartialLinkText", task: "Automate navigation links" },
            { day: 59, study: "XPath fundamentals", task: "Write 15 XPath expressions" },
            { day: 60, study: "Advanced XPath – contains, text, starts-with, axes", task: "Handle dynamic elements" },
            { day: 61, study: "CSS Selectors", task: "Write 15 CSS selectors" },
            { day: 62, study: "Implicit Wait, Explicit Wait and Fluent Wait", task: "Handle delayed elements" },
            { day: 63, study: "Locators assessment", task: "Complete 20 locator exercises" },
          ],
        },
        {
          weekNumber: 10,
          title: "Week 10 – Handling Web Elements",
          days: [
            { day: 64, study: "Dropdown handling", task: "Automate dropdown selection" },
            { day: 65, study: "Alerts and confirmation pop-ups", task: "Handle browser alerts" },
            { day: 66, study: "Frames and iFrames", task: "Automate an iframe form" },
            { day: 67, study: "Multiple windows and browser tabs", task: "Switch between windows" },
            { day: 68, study: "Actions class and mouse movements", task: "Perform hover and right-click" },
            { day: 69, study: "Keyboard events and JavaScript Executor", task: "Automate keyboard interactions" },
            { day: 70, study: "File upload, screenshots and exception handling", task: "Upload a file and capture screenshot" },
          ],
        },
        {
          weekNumber: 11,
          title: "Week 11 – Selenium Practical and Assessment",
          milestone: "You should be able to independently write Selenium WebDriver scripts using Java.",
          days: [
            { day: 71, study: "Cross-browser testing", task: "Run a script in multiple browsers" },
            { day: 72, study: "Headless browser testing and browser options", task: "Execute headless test" },
            { day: 73, study: "Dynamic elements and stale element handling", task: "Automate a dynamic webpage" },
            { day: 74, study: "Selenium debugging and error handling", task: "Fix 5 intentionally broken scripts" },
            { day: 75, study: "End-to-end login and registration automation", task: "Build a test flow" },
            { day: 76, study: "Selenium mini-project", task: "Automate search, product selection and checkout flow" },
            { day: 77, study: "Phase 4 examination", task: "30 MCQs + 5 coding tasks + project review" },
          ],
        },
      ],
    },
    {
      phaseNumber: 5,
      title: "PHASE 5 – TESTNG, MAVEN AND AUTOMATION FRAMEWORK",
      dayRange: "Days 78–105",
      weekRange: "Weeks 12–15",
      goal: "Move from writing individual automation scripts to developing reusable automation frameworks.",
      references: [
        "TestNG | IntelliJ IDEA Documentation",
        "Chapter 2.2 - Creating a Maven Project",
        "Page Object Model Framework Architecture Diagram - Infoupdate.org",
      ],
      weeks: [
        {
          weekNumber: 12,
          title: "Week 12 – TestNG Fundamentals",
          days: [
            { day: 78, study: "TestNG introduction and installation", task: "Configure TestNG" },
            { day: 79, study: "TestNG annotations – BeforeSuite, BeforeTest, BeforeClass, BeforeMethod", task: "Create annotated test classes" },
            { day: 80, study: "@Test and execution priority", task: "Execute multiple tests" },
            { day: 81, study: "TestNG assertions", task: "Write validation tests" },
            { day: 82, study: "TestNG XML and suite execution", task: "Create testng.xml" },
            { day: 83, study: "TestNG reports and execution results", task: "Generate reports" },
            { day: 84, study: "Weekly assessment", task: "Build a small TestNG suite" },
          ],
        },
        {
          weekNumber: 13,
          title: "Week 13 – Advanced TestNG",
          days: [
            { day: 85, study: "Parameters and @Parameters", task: "Pass browser configuration" },
            { day: 86, study: "DataProvider", task: "Run login tests with multiple users" },
            { day: 87, study: "Grouping test cases", task: "Separate smoke and regression tests" },
            { day: 88, study: "Test dependencies", task: "Implement dependent test methods" },
            { day: 89, study: "TestNG Listeners", task: "Capture test execution events" },
            { day: 90, study: "Parallel testing", task: "Execute tests in parallel" },
            { day: 91, study: "TestNG practical assessment", task: "Create a data-driven test suite" },
          ],
        },
        {
          weekNumber: 14,
          title: "Week 14 – Maven and POM",
          days: [
            { day: 92, study: "Maven introduction and installation", task: "Configure Maven" },
            { day: 93, study: "Maven architecture and lifecycle", task: "Understand validate, compile, test and package" },
            { day: 94, study: "pom.xml and dependency management", task: "Add Selenium and TestNG dependencies" },
            { day: 95, study: "Maven build commands", task: "Execute tests using Maven" },
            { day: 96, study: "Page Object Model introduction", task: "Understand framework structure" },
            { day: 97, study: "Page classes, locators and reusable methods", task: "Create LoginPage" },
            { day: 98, study: "Maven + POM assessment", task: "Build a basic POM project" },
          ],
        },
        {
          weekNumber: 15,
          title: "Week 15 – Framework Development",
          milestone: "Create a reusable Selenium automation framework using Java, TestNG, Maven and POM.",
          days: [
            { day: 99, study: "Framework architecture and folder structure", task: "Create framework directories" },
            { day: 100, study: "BaseTest, WebDriver setup and teardown", task: "Create reusable setup" },
            { day: 101, study: "Configuration files and test data management", task: "Create config.properties" },
            { day: 102, study: "Logging and reporting", task: "Integrate logging and reports" },
            { day: 103, study: "Screenshots on failure and exception handling", task: "Capture failure screenshots" },
            { day: 104, study: "Hybrid framework design and implementation", task: "Integrate POM and TestNG" },
            { day: 105, study: "Framework assessment", task: "Complete Selenium framework mini-project" },
          ],
        },
      ],
    },
    {
      phaseNumber: 6,
      title: "PHASE 6 – PLAYWRIGHT WITH JAVASCRIPT",
      dayRange: "Days 106–140",
      weekRange: "Weeks 16–20",
      goal: "Learn modern browser automation using Playwright and JavaScript, following your third PDF.",
      expectedOutput:
        "Important: Learn JavaScript fundamentals before Playwright to thoroughly understand the language powering your automation scripts.",
      references: [
        "Playwright vs Selenium vs Cypress: A detailed Comparison 2025",
        "Running and debugging tests | Playwright",
        "Best Practices | Playwright",
      ],
      weeks: [
        {
          weekNumber: 16,
          title: "Week 16 – JavaScript and Playwright Setup",
          days: [
            { day: 106, study: "JavaScript introduction, variables and data types", task: "Write basic JS programs" },
            { day: 107, study: "Operators, conditions and loops", task: "Solve 10 JS problems" },
            { day: 108, study: "Functions, arrow functions and scope", task: "Create reusable functions" },
            { day: 109, study: "Arrays, objects and array methods", task: "Write array/object programs" },
            { day: 110, study: "Promises, async and await", task: "Practise asynchronous JavaScript" },
            { day: 111, study: "Node.js, npm and package.json", task: "Install Node.js and create a project" },
            { day: 112, study: "JavaScript revision and assessment", task: "20 JS exercises" },
          ],
        },
        {
          weekNumber: 17,
          title: "Week 17 – Playwright Fundamentals",
          days: [
            { day: 113, study: "Automation testing introduction, Playwright vs Selenium vs Cypress", task: "Compare tools" },
            { day: 114, study: "Playwright installation and project creation", task: "Install Playwright" },
            { day: 115, study: "Project structure, tests and playwright.config", task: "Understand project files" },
            { day: 116, study: "First Playwright test – test() and expect()", task: "Create your first test" },
            { day: 117, study: "Browser, Page and BrowserContext", task: "Launch browser and create contexts" },
            { day: 118, study: "Navigation, URL and page title validation", task: "Automate Google page checks" },
            { day: 119, study: "Playwright fundamentals assessment", task: "Create 5 basic tests" },
          ],
        },
        {
          weekNumber: 18,
          title: "Week 18 – Playwright Locators and Actions",
          days: [
            { day: 120, study: "getByText() and getByRole()", task: "Locate and interact with elements" },
            { day: 121, study: "getByLabel() and getByPlaceholder()", task: "Automate form inputs" },
            { day: 122, study: "CSS selectors and XPath", task: "Practise locators" },
            { day: 123, study: "click(), fill(), type(), clear()", task: "Automate login forms" },
            { day: 124, study: "Check, uncheck, hover, double-click and right-click", task: "Automate user actions" },
            { day: 125, study: "Dropdowns and auto-suggest dropdowns", task: "Test selection workflows" },
            { day: 126, study: "Locator and action assessment", task: "Build form automation tests" },
          ],
        },
        {
          weekNumber: 19,
          title: "Week 19 – Advanced Web Element Handling",
          days: [
            { day: 127, study: "Alerts and dialogs", task: "Handle alert and confirmation dialogs" },
            { day: 128, study: "Frames and iFrames", task: "Automate iframe content" },
            { day: 129, study: "Multiple tabs and windows", task: "Switch between pages" },
            { day: 130, study: "File upload and download", task: "Automate file handling" },
            { day: 131, study: "Assertions – hard and soft assertions", task: "Validate success and error messages" },
            { day: 132, study: "Auto-waiting and explicit waits", task: "Handle delayed elements" },
            { day: 133, study: "Timeout handling and debugging", task: "Fix timeout failures" },
          ],
        },
        {
          weekNumber: 20,
          title: "Week 20 – Playwright Framework and Project",
          milestone: "Develop a complete Playwright JavaScript automation project with reusable page classes and data-driven tests.",
          days: [
            { day: 134, study: "Screenshots and videos", task: "Capture evidence on test failure" },
            { day: 135, study: "Page Object Model", task: "Create LoginPage class" },
            { day: 136, study: "Reusability and clean test design", task: "Build reusable page methods" },
            { day: 137, study: "Data-driven testing and JSON test data", task: "Test multiple user accounts" },
            { day: 138, study: "Login, dashboard and logout automation", task: "Create end-to-end tests" },
            { day: 139, study: "AI for Playwright – script generation, locator suggestions and debugging", task: "Use AI to improve a test" },
            { day: 140, study: "Phase 6 examination", task: "Complete Playwright mini-project" },
          ],
        },
      ],
    },
    {
      phaseNumber: 7,
      title: "PHASE 7 – GIT, GITHUB, JENKINS AND CI/CD",
      dayRange: "Days 141–161",
      weekRange: "Weeks 21–23",
      goal: "Learn how automation testing is executed in real software company environments.",
      references: [
        "Introduction to Jenkins: Features, Use Cases, and Project Types | by Prateek Malhotra | Medium",
        "How to Host Your Project on GitHub – Explained With Examples",
        "appinsights-surefire-action: Project Intro · Jonathan Share's Blog",
      ],
      weeks: [
        {
          weekNumber: 21,
          title: "Week 21 – Git, GitHub and Jenkins Introduction",
          days: [
            { day: 141, study: "Git fundamentals and version control", task: "Install Git" },
            { day: 142, study: "Git commands – init, add, commit, status, log", task: "Create local repository" },
            { day: 143, study: "GitHub, push, pull and clone", task: "Upload Selenium project" },
            { day: 144, study: "Branching, merging and pull requests", task: "Practise Git branching" },
            { day: 145, study: "CI/CD fundamentals and CI vs CD", task: "Draw CI/CD workflow" },
            { day: 146, study: "Jenkins introduction and architecture", task: "Understand Jenkins components" },
            { day: 147, study: "Weekly assessment", task: "Push a project and explain CI/CD" },
          ],
        },
        {
          weekNumber: 22,
          title: "Week 22 – Jenkins Integration",
          days: [
            { day: 148, study: "Jenkins installation and dashboard", task: "Install Jenkins" },
            { day: 149, study: "Jenkins plugins and configuration", task: "Configure required plugins" },
            { day: 150, study: "Java and Maven configuration in Jenkins", task: "Configure Selenium environment" },
            { day: 151, study: "GitHub repository integration", task: "Connect GitHub to Jenkins" },
            { day: 152, study: "Running Selenium tests using Jenkins", task: "Execute Maven test command" },
            { day: 153, study: "Node.js and Playwright setup in Jenkins", task: "Configure Playwright environment" },
            { day: 154, study: "Running Playwright tests in Jenkins", task: "Execute Playwright test suite" },
          ],
        },
        {
          weekNumber: 23,
          title: "Week 23 – Jenkins Pipelines and Reporting",
          milestone: "Connect GitHub, Selenium, Playwright and Jenkins into working automation pipelines.",
          days: [
            { day: 155, study: "Jenkins pipeline introduction and Jenkinsfile", task: "Create Jenkinsfile" },
            { day: 156, study: "Declarative pipeline – stages and steps", task: "Build a pipeline" },
            { day: 157, study: "GitHub Webhooks", task: "Trigger builds on code push" },
            { day: 158, study: "Scheduled builds using cron", task: "Schedule test execution" },
            { day: 159, study: "Parallel execution and cross-browser testing", task: "Run browser tests" },
            { day: 160, study: "TestNG reports, Extent Reports, HTML reports, screenshots and notifications", task: "Configure reports" },
            { day: 161, study: "CI/CD assessment", task: "Execute a complete automated pipeline" },
          ],
        },
      ],
    },
    {
      phaseNumber: 8,
      title: "PHASE 8 – REAL-TIME PROJECTS AND PLACEMENT PREPARATION",
      dayRange: "Days 162–182",
      weekRange: "Weeks 24–26",
      goal: "Convert your knowledge into projects that you can demonstrate during interviews.",
      references: [
        "Testing automation | CycleLabs",
        "How to Hire QA and Automation Engineers | Complete 2025 Hiring Guide",
        "Top 10 Software Engineer Interview Questions and How to Answer Them (2026) – AlignCV Blog",
      ],
      weeks: [
        {
          weekNumber: 24,
          title: "Week 24 – Manual + Selenium Final Project",
          days: [
            { day: 162, study: "Project requirements and test planning", task: "Select e-commerce application" },
            { day: 163, study: "Manual test scenarios and test cases", task: "Write 40 test cases" },
            { day: 164, study: "Defect reporting and RTM", task: "Prepare bug reports and RTM" },
            { day: 165, study: "Selenium framework architecture", task: "Design project structure" },
            { day: 166, study: "Login, registration and navigation automation", task: "Implement test scripts" },
            { day: 167, study: "Product search, cart and checkout automation", task: "Implement test flows" },
            { day: 168, study: "Selenium project review", task: "Execute tests and fix failures" },
          ],
        },
        {
          weekNumber: 25,
          title: "Week 25 – Playwright + Jenkins Final Project",
          days: [
            { day: 169, study: "Playwright project requirements and architecture", task: "Design framework" },
            { day: 170, study: "Page Object Model implementation", task: "Create page classes" },
            { day: 171, study: "Login and registration tests", task: "Implement scripts" },
            { day: 172, study: "Search, product and cart testing", task: "Implement workflows" },
            { day: 173, study: "Data-driven testing and reporting", task: "Integrate test data" },
            { day: 174, study: "Jenkins CI/CD integration", task: "Configure pipeline" },
            { day: 175, study: "Final Playwright assessment", task: "Execute full test suite" },
          ],
        },
        {
          weekNumber: 26,
          title: "Week 26 – Interview and Job Preparation",
          milestone: "182-day roadmap completed!",
          days: [
            { day: 176, study: "Manual Testing interview preparation", task: "Answer 30 questions" },
            { day: 177, study: "Java and OOP interview preparation", task: "Solve 5 coding questions" },
            { day: 178, study: "Selenium and TestNG interview preparation", task: "Answer 30 questions" },
            { day: 179, study: "Playwright interview preparation", task: "Answer 25 questions" },
            { day: 180, study: "API Testing and SQL interview preparation", task: "Solve API and SQL questions" },
            { day: 181, study: "Jenkins, Git and CI/CD interview preparation", task: "Explain your pipeline" },
            { day: 182, study: "Complete mock interview", task: "Practical + technical + project presentation" },
          ],
        },
      ],
    },
  ] as TestingPhaseEntry[],
  portfolioProjects: [
    {
      number: 1,
      title: "Manual Testing Project",
      summary: "Test cases, test plan, bug reports, RTM and execution report.",
      reference: "Manual testing: Mobile App, webpage, website and bug report",
    },
    {
      number: 2,
      title: "Selenium Automation Framework",
      summary: "Java + Selenium + TestNG + Maven + POM.",
      reference: "Building a Selenium Framework from A to Z",
    },
    {
      number: 3,
      title: "API Testing Project",
      summary: "Postman collections, assertions and API validation.",
      reference: "REST API Test Automation: Postman Collections | by Andrei Dobra | Medium",
    },
    {
      number: 4,
      title: "Playwright Automation Framework",
      summary: "JavaScript + Playwright + POM + JSON data.",
      reference: "Playwright E2E Testing: Page Object Model, Fixtures & CI/CD - Ilir Ivezaj",
    },
    {
      number: 5,
      title: "CI/CD Automation Project",
      summary: "GitHub + Jenkins + Selenium / Playwright + reports.",
      reference: "Day 3: Mastering Jenkins DevOps Build Stages and Steps",
    },
  ],
  rules: [
    "Don't skip a day just because the concept looks easy.",
    "Don't move to automation without understanding manual testing.",
    "Write code yourself rather than just copying mine.",
    "Every Sunday, take a test.",
    "Maintain your Java and DSA placement preparation separately.",
    "Build projects while learning, not only at the end.",
    "Don't chase certificates instead of practical skills.",
  ],
};
