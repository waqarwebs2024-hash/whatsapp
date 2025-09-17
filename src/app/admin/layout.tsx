'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid, Folder, PanelLeft, LogOut, Megaphone } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarFooter,
  SidebarSeparator
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { logout } from './login/actions';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: Home },
    { href: '/admin/groups', label: 'Groups', icon: Grid },
    { href: '/admin/categories', label: 'Categories', icon: Folder },
    { href: '/admin/advertising', label: 'Advertising', icon: Megaphone },
  ];
  
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }


  return (
    <SidebarProvider>
      <Sidebar variant="inset" side="left" collapsible="icon">
        <SidebarHeader className="border-b">
           <Link href="/" className="flex items-center gap-2 font-headline text-lg font-semibold" >
              <Icons.logo className="h-5 w-5 text-primary" />
              <span className="group-data-[collapsible=icon]:hidden">
                CommunityHub
              </span>
            </Link>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter className="p-2">
          <form action={logout}>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={{children: "Logout"}} asChild>
                    <button type="submit" className="w-full">
                      <LogOut />
                      <span>Logout</span>
                    </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </form>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-background px-6">
            <SidebarTrigger className="md:hidden"/>
            <div className="flex-1">
                <h1 className="font-headline text-lg font-semibold">
                    {navItems.find(item => pathname.startsWith(item.href))?.label || 'Admin'}
                </h1>
            </div>
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary">
                Back to Site
            </Link>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
