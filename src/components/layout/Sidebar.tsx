import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Users, Building2, Calendar, FileText, Settings, Building, ChevronLeft } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const { open, setOpen } = useSidebar();
  const isMobile = useIsMobile();
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard', roles: ['super_admin', 'general_manager', 'reservation_manager', 'owner', 'staff'] },
    { icon: Users, label: 'Users', path: '/users', roles: ['super_admin'] },
    { icon: Building2, label: 'Properties', path: '/properties', roles: ['super_admin', 'general_manager', 'owner'] },
    { icon: Calendar, label: 'Reservations', path: '/reservations', roles: ['super_admin', 'general_manager', 'reservation_manager'] },
    { icon: FileText, label: 'Reports', path: '/reports', roles: ['super_admin', 'general_manager', 'owner'] },
    { icon: Settings, label: 'Settings', path: '/settings', roles: ['super_admin', 'general_manager'] },
  ];

  const filteredItems = menuItems.filter(item => 
    user && item.roles.includes(user.role)
  );

  const handleNavClick = () => {
    if (isMobile) {
      setOpen(false);
    }
  };

  return (
    <ShadcnSidebar collapsible="icon" variant="sidebar" className="border-r border-sidebar-border z-50">
      {/* Header with Logo and Toggle */}
      <SidebarHeader className="h-16 flex flex-row items-center justify-between px-3 border-b border-sidebar-border">
        <div className="flex items-center gap-2 min-w-0 overflow-hidden">
          <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <Building className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-sidebar-foreground whitespace-nowrap group-data-[collapsible=icon]:opacity-0 group-data-[collapsible=icon]:w-0 transition-all overflow-hidden">
            PMS
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setOpen(!open)}
          className="h-8 w-8 flex-shrink-0"
        >
          <ChevronLeft className={cn(
            "w-4 h-4 transition-transform",
            !open && "rotate-180"
          )} />
        </Button>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredItems.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.path}
                      onClick={handleNavClick}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground transition-all',
                          isActive
                            ? 'bg-sidebar-accent text-sidebar-primary font-medium'
                            : 'hover:bg-sidebar-accent/50'
                        )
                      }
                    >
                      <item.icon className="w-5 h-5 flex-shrink-0" />
                      <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

    </ShadcnSidebar>
  );
};
