import * as React from "react";
import {
  Calendar,
  ChevronRight,
  CloudUpload,
  LogOut,
  Map,
  Moon,
  Plus,
  SlidersHorizontal,
  SquareChartGantt,
  Sun,
  User,
} from "lucide-react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";
import { Overview } from "./icons/overview";
import { Logo } from "./icons/logo";
import { Ovals } from "./icons/ovals";
import ThemeToggle from "./theme-toggle";

const data = {
  navMain: [
    {
      title: "Team",
      url: "#",
    },
    {
      title: "Projects",
      url: "#",
      items: [
        {
          title: "All projects (3)",
          url: "#",
        },
        {
          title: "Design system",
          url: "#",
          isActive: true,
        },
        {
          title: "User flow",
          url: "#",
        },
        {
          title: "Ux research",
          url: "#",
        },
      ],
    },
    {
      title: "Tasks",
      url: "#",
      items: [
        {
          title: "All tasks (11)",
          url: "#",
        },
        {
          title: "To do",
          url: "#",
        },
        {
          title: "In progress",
          url: "#",
        },
        {
          title: "Done (3)",
          url: "#",
        },
      ],
    },
    {
      title: "Reminders",
      url: "#",
    },
    {
      title: "Messengers",
      url: "#",
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props} className="flex flex-row">
      <div className="flex flex-col items-center justify-between gap-10 py-6 w-22.5 text-white bg-primary [&_svg]:size-5.5">
        <div className="flex flex-col items-center gap-y-10 ">
          <Ovals />
          <Logo />
          <div className="rounded-full flex items-center justify-center size-12 bg-[#FFFFFF1A]">
            <Overview />
          </div>
          <User />
          <Calendar />
          <SquareChartGantt />
          <CloudUpload />
          <Map />
          <SlidersHorizontal />
        </div>
        <LogOut />
      </div>
      <div className="flex flex-col py-8 grow bg-sidebar">
        <SidebarHeader className="flex items-center justify-between dark:text-white">
          <h1 className="text-3xl font-bold text-primary dark:text-white">Projects️</h1>
          <Button
            size={"icon"}
            className="rounded-full size-7 bg-secondary dark:bg-secondary text-primary"
          >
            <Plus />
          </Button>
        </SidebarHeader>
        <SidebarContent className="gap-0 px-7">
          {data.navMain.map((item) => (
            <Collapsible
              key={item.title}
              title={item.title}
              defaultOpen
              className="group/collapsible"
            >
              <SidebarGroup>
                <SidebarGroupLabel
                  asChild
                  className="group/label text-muted text-base group-data-[state=open]/collapsible:text-primary dark:text-white"
                >
                  <CollapsibleTrigger>
                    {item.title}{" "}
                    <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                  </CollapsibleTrigger>
                </SidebarGroupLabel>
                <CollapsibleContent className="border-l px-6 relative">
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {item.items?.map((item) => (
                        <SidebarMenuItem key={item.title}>
                          <SidebarMenuButton
                            className="w-fit rounded-full dark:text-white"
                            asChild
                            isActive={item.isActive}
                          >
                            <a href={item.url}>{item.title}</a>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          ))}
        </SidebarContent>
        <SidebarFooter className="mt-auto">
          <ThemeToggle />
        </SidebarFooter>
      </div>
      <SidebarRail />
    </Sidebar>
  );
}
