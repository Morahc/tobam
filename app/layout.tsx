import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import type { Metadata } from "next";
import { Exo_2 } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import BoardViewContextProvider from "@/context/board-view-context";
import TaskEditorContextProvider from "@/context/task-editor-context";
import TasksContextProvider from "@/context/tasks-context";
import ThemeContextProvider from "@/context/theme-context";

const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tobam Assessment",
  description: "A task board where each task's checklist decides its column.",
};

// Applies the saved or system theme before first paint, so dark-mode visitors don't see a light flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${exo2.className} antialiased`}>
        <ThemeContextProvider>
          <SidebarProvider>
            <TasksContextProvider>
              <BoardViewContextProvider>
                <TaskEditorContextProvider>
                  <AppSidebar />
                  <SidebarInset className="dark:bg-[#2A2B2F] min-w-0">
                    <Header />
                    <div className="flex flex-1 flex-col gap-4 p-4">{children}</div>
                  </SidebarInset>
                </TaskEditorContextProvider>
              </BoardViewContextProvider>
            </TasksContextProvider>
          </SidebarProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
