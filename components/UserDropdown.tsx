"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import NavItems from "./NavItems";
import { LogOut } from "lucide-react";

const UserDropdown = () => {
  const router = useRouter();

  const handleSignOut = async () => {
    router.push("/sign-in");
  };

  const user = { name: "Jhon", email: "abhi@mail.com" };

  return (
    <DropdownMenu>
      {/* === Trigger === */}
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex items-center gap-3 px-2 py-1.5 text-gray-400 hover:text-yellow-500 transition-colors"
        >
          <Avatar className="h-8 w-8">
            {/* <AvatarImage src="https://github.com/shadcn.png" /> */}
            <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
              {user.name[0]}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:flex flex-col items-start">
            <span className="text-sm font-medium">{user.name}</span>
          </div>
        </Button>
      </DropdownMenuTrigger>

      {/* === Dropdown Menu Content === */}
      <DropdownMenuContent
        align="end"
        className="w-56 rounded-md bg-[#1E1E1E] border border-gray-700 shadow-lg text-gray-400"
      >
        {/* Header */}
        <DropdownMenuLabel className="pb-2 border-b border-gray-700">
          <div className="flex items-center gap-3 py-2">
            <Avatar className="h-10 w-10">
              {/* <AvatarImage src="https://github.com/shadcn.png" /> */}
              <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                {user.name[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-base font-medium text-gray-200">
                {user.name}
              </span>
              <span className="text-sm text-gray-500">{user.email}</span>
            </div>
          </div>
        </DropdownMenuLabel>

        {/* Logout Item */}
        <DropdownMenuSeparator className="bg-gray-700" />
        <DropdownMenuItem
          onClick={handleSignOut}
          className="flex items-center gap-2 text-gray-200 text-sm font-medium hover:text-yellow-500 focus:bg-transparent transition-colors cursor-pointer px-3 py-2"
        >
          <LogOut className="h-4 w-4 hidden sm:block" />
          <span>Logout</span>
        </DropdownMenuItem>

        {/* Mobile Nav */}
        <DropdownMenuSeparator className="bg-gray-700" />
        <nav className="sm:hidden px-2 py-1">
          <NavItems />
        </nav>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserDropdown;
