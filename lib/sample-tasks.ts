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
  ];
}
