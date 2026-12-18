import { Task } from "@/types";
import moment from "moment";

/** Tasks shown on a first visit, dated relative to that day so every due-date state appears. */
export function sampleTasks(today: string): Task[] {
  const daysFromToday = (days: number) => moment(today).add(days, "days").format("YYYY-MM-DD");
  const minutesAgo = (minutes: number) => moment().subtract(minutes, "minutes").toISOString();

  return [
    {
      id: "task-1",
      name: "Design Homepage",
      description: "Create wireframes and final UI design for the homepage.",
      dueDate: daysFromToday(8),
      checklist: [
        { id: "ti-1", description: "Finalize color palette", done: false },
        { id: "ti-2", description: "Design hero section", done: false },
        { id: "ti-3", description: "Responsive layout check", done: false },
      ],
      createdAt: minutesAgo(40),
    },
    {
      id: "task-2",
      name: "API Integration",
      description: "Integrate backend API with the dashboard components.",
      dueDate: daysFromToday(2),
      checklist: [
        { id: "ti-4", description: "Set up Axios client", done: true },
        { id: "ti-5", description: "Handle authentication headers", done: false },
        { id: "ti-6", description: "Test endpoints with Postman", done: false },
      ],
      createdAt: minutesAgo(30),
    },
    {
      id: "task-3",
      name: "User Authentication",
      description: "Implement login, signup, and forgot password flows.",
      dueDate: daysFromToday(-3),
      checklist: [
        { id: "ti-7", description: "Build login form", done: true },
        { id: "ti-8", description: "Add validation for inputs", done: true },
        { id: "ti-9", description: "Forgot password flow", done: false },
      ],
      createdAt: minutesAgo(20),
    },
    {
      id: "task-4",
      name: "Testing",
      description: "Write unit tests and integration tests for major components.",
      dueDate: daysFromToday(14),
      checklist: [
        { id: "ti-10", description: "Configure Jest", done: true },
        { id: "ti-11", description: "Set up React Testing Library", done: true },
        { id: "ti-12", description: "Write integration tests", done: true },
      ],
      createdAt: minutesAgo(10),
    },
    {
      id: "task-5",
      name: "Performance Audit",
      description: "Find and fix what slows down the first load of the dashboard.",
      dueDate: daysFromToday(-1),
      checklist: [
        { id: "ti-13", description: "Run Lighthouse on key pages", done: false },
        { id: "ti-14", description: "Lazy-load the charts bundle", done: false },
        { id: "ti-15", description: "Compress hero images", done: false },
        { id: "ti-16", description: "Re-run and compare scores", done: false },
      ],
      createdAt: minutesAgo(90),
    },
    {
      id: "task-6",
      name: "Onboarding Emails",
      description: "Write the welcome sequence new users get in their first week.",
      dueDate: daysFromToday(5),
      checklist: [
        { id: "ti-17", description: "Outline the three emails", done: false },
        { id: "ti-18", description: "Write copy", done: false },
        { id: "ti-19", description: "Design the email template", done: false },
        { id: "ti-20", description: "Send test emails to the team", done: false },
        { id: "ti-21", description: "Schedule the sequence", done: false },
      ],
      createdAt: minutesAgo(80),
    },
    {
      id: "task-7",
      name: "Dark Mode Polish",
      description: "Fix contrast issues reported after the dark theme launch.",
      dueDate: daysFromToday(1),
      checklist: [
        { id: "ti-22", description: "Audit text contrast", done: true },
        { id: "ti-23", description: "Fix chart colors", done: false },
      ],
      createdAt: minutesAgo(70),
    },
    {
      id: "task-8",
      name: "Accessibility Review",
      description: "Check keyboard navigation and screen reader labels across the app.",
      dueDate: daysFromToday(10),
      checklist: [
        { id: "ti-24", description: "Tab through every page", done: true },
        { id: "ti-25", description: "Label icon-only buttons", done: true },
        { id: "ti-26", description: "Test with a screen reader", done: false },
        { id: "ti-27", description: "Add skip-to-content link", done: false },
      ],
      createdAt: minutesAgo(60),
    },
    {
      id: "task-9",
      name: "Deploy to Staging",
      description: "Get the latest build onto staging for the review session.",
      dueDate: daysFromToday(-2),
      checklist: [
        { id: "ti-28", description: "Merge release branch", done: true },
        { id: "ti-29", description: "Run database migrations", done: true },
        { id: "ti-30", description: "Smoke-test the main flows", done: true },
      ],
      createdAt: minutesAgo(50),
    },
    {
      id: "task-10",
      name: "Analytics Events",
      description: "Track sign-ups and task creation so we can see what people use.",
      dueDate: daysFromToday(21),
      checklist: [
        { id: "ti-31", description: "Agree on event names", done: false },
        { id: "ti-32", description: "Add tracking calls", done: false },
      ],
      createdAt: minutesAgo(5),
    },
  ];
}
