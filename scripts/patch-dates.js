/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

// 1. Patch data-layer.ts
const dataLayerPath = path.join(root, "src/lib/data-layer.ts");
let dataLayer = fs.readFileSync(dataLayerPath, "utf8");
dataLayer = dataLayer.replace(
  'const today = new Date().toISOString().split("T")[0];',
  'const STATIC_ISO = "2026-11-28T00:00:00.000Z";\n  const today = "2026-11-28";'
);
dataLayer = dataLayer.replace(
  'const baseStartDate = new Date();',
  'const baseStartDate = new Date("2026-11-28T00:00:00.000Z");'
);
dataLayer = dataLayer.replaceAll('new Date().toISOString()', 'STATIC_ISO');
fs.writeFileSync(dataLayerPath, dataLayer);
console.log("Patched data-layer.ts");

// 2. Patch topbar.tsx
const topbarPath = path.join(root, "src/components/layout/topbar.tsx");
let topbar = fs.readFileSync(topbarPath, "utf8");
topbar = topbar.replace(
  `  const todayFormatted = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });`,
  `  const [todayFormatted, setTodayFormatted] = useState("Sat, Nov 28, 2026");

  React.useEffect(() => {
    setTodayFormatted(
      new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    );
  }, []);`
);
fs.writeFileSync(topbarPath, topbar);
console.log("Patched topbar.tsx");

// 3. Patch dashboard/page.tsx
const dashboardPath = path.join(root, "src/app/dashboard/page.tsx");
let dash = fs.readFileSync(dashboardPath, "utf8");
dash = dash.replace(
  'const todayStr = useMemo(() => new Date().toISOString().split("T")[0], []);',
  `const [todayStr, setTodayStr] = useState("2026-11-28");
  React.useEffect(() => {
    setTodayStr(new Date().toISOString().split("T")[0]);
  }, []);`
);
fs.writeFileSync(dashboardPath, dash);
console.log("Patched dashboard/page.tsx");

// 4. Patch planner/page.tsx
const plannerPath = path.join(root, "src/app/planner/page.tsx");
let planner = fs.readFileSync(plannerPath, "utf8");
planner = planner.replace(
  'const [inlineDueDate, setInlineDueDate] = useState(new Date().toISOString().split("T")[0]);',
  'const [inlineDueDate, setInlineDueDate] = useState("2026-11-28");'
);
planner = planner.replace(
  'const todayStr = useMemo(() => new Date().toISOString().split("T")[0], []);',
  `const [todayStr, setTodayStr] = useState("2026-11-28");
  React.useEffect(() => {
    const d = new Date().toISOString().split("T")[0];
    setTodayStr(d);
    setInlineDueDate(d);
  }, []);`
);
fs.writeFileSync(plannerPath, planner);
console.log("Patched planner/page.tsx");

// 5. Patch jobs/page.tsx
const jobsPath = path.join(root, "src/app/jobs/page.tsx");
let jobs = fs.readFileSync(jobsPath, "utf8");
jobs = jobs.replace(
  'const [appDate, setAppDate] = useState(new Date().toISOString().split("T")[0]);',
  'const [appDate, setAppDate] = useState("2026-11-28");'
);
fs.writeFileSync(jobsPath, jobs);
console.log("Patched jobs/page.tsx");

// 6. Patch timetable/page.tsx
const timetablePath = path.join(root, "src/app/timetable/page.tsx");
let timetable = fs.readFileSync(timetablePath, "utf8");
timetable = timetable.replace(
  'const isToday = new Date().getDay() === idx;',
  'const isToday = false;'
);
fs.writeFileSync(timetablePath, timetable);
console.log("Patched timetable/page.tsx");

// 7. Patch quick-add-modal.tsx
const quickAddPath = path.join(root, "src/components/ui/quick-add-modal.tsx");
let quickAdd = fs.readFileSync(quickAddPath, "utf8");
quickAdd = quickAdd.replace(
  'const [taskDueDate, setTaskDueDate] = useState(new Date().toISOString().split("T")[0]);',
  'const [taskDueDate, setTaskDueDate] = useState("2026-11-28");'
);
fs.writeFileSync(quickAddPath, quickAdd);
console.log("Patched quick-add-modal.tsx");
