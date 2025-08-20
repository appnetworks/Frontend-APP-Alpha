"use client";

import { IconLogout, IconUserCircle } from "@tabler/icons-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";
import { logoutAction } from "@/data/actions/auth-actions";
import { getStrapiMedia } from "@/lib/utils";


export function NavUser() {

  const { isMobile } = useSidebar();


  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg">
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={""} />
                <AvatarFallback className="rounded-lg">{""}</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{""}</span>
                <span className="text-muted-foreground truncate text-xs">{""}</span>
              </div>
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="min-w-56 rounded-lg" side={isMobile ? "bottom" : "right"} align="end" sideOffset={4}>
            <DropdownMenuLabel className="p-2 font-normal">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={""} />
                  <AvatarFallback className="rounded-lg">{""}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{""}</p>
                  <p className="text-xs text-muted-foreground">{""}</p>
                </div>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem>
              <IconUserCircle />
              Profile
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <form action={logoutAction} className="w-full">
              <DropdownMenuItem asChild>
                <button className="w-full flex items-center gap-2 text-red-500">
                  <IconLogout className="text-red-500" />
                  Logout
                </button>
              </DropdownMenuItem>
            </form>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
