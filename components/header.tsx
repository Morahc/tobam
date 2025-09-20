import { Bell, Calendar, Search } from "lucide-react";
import Image from "next/image";

export default function Header() {
  return (
    <header className="px-8 h-[94px] flex items-center justify-between">
      <h1 className="font-bold text-xl">Welcome back, Vincent 👋</h1>
      <div className="flex gap-5.5 items-center [&_svg]:size-5.5 dark:text-muted">
        <Search />
        <Bell />
        <div className="flex items-center gap-2">
          <Calendar />
          <span className="font-semibold text-muted">19 May 2022</span>
        </div>
        <Image width={36} height={36} alt="Profile Image" src={"/Profile.png"} />
      </div>
    </header>
  );
}
