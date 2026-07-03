import { Fragment } from "react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Separator } from "./ui/separator";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger } from "./ui/sidebar";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Bell, FolderKanban, Home, LayoutDashboard, SettingsIcon, ShieldCheck } from "lucide-react";
import Footer from "./Footer"
import Header from "./Header"
export default function Layout() {
  const location = useLocation()
  const navItems = [
    { label: "Welcome", to: "/", icon: Home },
    { label: "Auth", to: "/auth", icon: ShieldCheck },
    { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
    { label: "Projects", to: "/projects", icon: FolderKanban },
    { label: "Notifications", to: "/notifications", icon: Bell, badge: "4" },
    { label: "Settings", to: "/settings", icon: SettingsIcon },
  ]

  const pathParts = location.pathname.split("/").filter(Boolean)
  const crumbs = [
    { label: "Home", href: "/" },
    ...pathParts.map((part, index) => ({
      label: part.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
      href: `/${pathParts.slice(0, index + 1).join("/")}`,
    })),
  ]

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader>
          <Link to="/" className="flex items-center gap-2 rounded-md px-2 py-1 text-sidebar-foreground hover:bg-sidebar-accent">
            <Avatar className="size-7">
              <AvatarFallback>CP</AvatarFallback>
            </Avatar>
            <div className="group-data-[collapsible=icon]:hidden">
              <p className="text-sm font-semibold">Collaborative Project Management Tool</p>
              <p className="text-xs text-sidebar-foreground/70">Collaborative PM</p>
            </div>
          </Link>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Main navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navItems.map((item) => (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton asChild isActive={location.pathname === item.to} tooltip={item.label}>
                      <NavLink to={item.to}>
                        <item.icon />
                        <span>{item.label}</span>
                        {item.badge ? <Badge variant="secondary" className="ml-auto group-data-[collapsible=icon]:hidden">{item.badge}</Badge> : null}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
          <p className="px-2 text-xs text-sidebar-foreground/70 group-data-[collapsible=icon]:hidden">Plan, track, and deliver with clarity.</p>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset className="w-full min-w-0 bg-muted/30">
        <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70">
          <div className="flex items-center gap-3 px-4 py-2">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-5" />
            <Breadcrumb>
              <BreadcrumbList>
                {crumbs.map((crumb, index) => (
                  <Fragment key={crumb.href}>
                    <BreadcrumbItem>
                      {index === crumbs.length - 1 ? (
                        <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink asChild>
                          <Link to={crumb.href}>{crumb.label}</Link>
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                    {index < crumbs.length - 1 ? <BreadcrumbSeparator /> : null}
                  </Fragment>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <Header />
        <main className="w-full min-w-0 flex-1 p-4">
          <Outlet />
        </main>
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  )
}