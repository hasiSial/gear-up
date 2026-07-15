'use client';
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { ApplicationPages, navItems } from './data';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import SVG from 'react-inlinesvg';
import { useAppDispatch, useAppSelector } from '@/Redux/Hooks';
import { removeToken } from '@/Redux/Auth/Slice';
import * as routes from '@/routes/Index';
import { useEffect } from 'react';
import { usePage } from '@/Providers/PageProvider';
import type { RootState } from '@/Redux/Store';

const Logo = () => {
  return (
    <div className="flex w-full py-1">
      <img src="/images/portal-main-logo.svg" alt="gearup logo" className="h-[50px] w-[232px] object-cover" />
    </div>
  );
};

export function AppSidebar() {
  const { name } = useAppSelector((state: RootState) => state.authReducer);

  const pathName = useLocation().pathname;
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { pageInfo, setPageInfo } = usePage();

  const messageCount = 25;
  const logout = () => {
    dispatch(removeToken());
    navigate('/auth/login');
  };

  useEffect(() => {
    const pageMatch = navItems.find((item) => pathName.includes(item.link));
    if (pathName === routes.Dashboard()) {
      setPageInfo({ title: `Hello ${name} 👋🏻`, description: `Here’s what’s happening today at your gyms.` });
      return;
    }

    if (pageMatch) {
      const page = ApplicationPages[pageMatch.pageName as keyof typeof ApplicationPages];
      if (page) {
        setPageInfo({ title: page.title, description: page.description });
      }
    }
  }, [pathName, setPageInfo]);

  return (
    <Sidebar className="border-sidebar-ring border-r-2 py-3 bg-text-950">
      <SidebarHeader className="mb-4 ms-3">
        <Logo />
      </SidebarHeader>
      <SidebarContent className="px-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title} className="group/item">
                  <SidebarMenuButton
                    isActive={pathName.includes(item.link)}
                    className={`flex items-center text-text-25 text-base font-normal h-[50px] px-4 py-0 rounded-xl ${
                      pathName.includes(item.link) ? 'hover:bg-sidebar-accent' : ''
                    }`}
                    asChild
                  >
                    <Link className="py-5 flex items-center justify-between" to={item.link}>
                      <div className="flex items-center gap-2">
                        <SVG src={pathName.includes(item.link) ? item.iconActive : item.icon} style={{ width: '24px', height: '24px' }} />
                        <span className="">{item.title}</span>
                      </div>
                      {/* {item.title == 'Messages' && (
                        <span className="rounded-full min-w-6 min-h-6 max-w-auto max-h-auto flex items-center justify-center bg-primary text-sm font-medium text-text-850">
                          {messageCount}
                        </span>
                      )} */}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="">
        <Link
          to={routes.Settings()}
          // to="#"
          onClick={() => {
            const page = ApplicationPages['settings'];
            setPageInfo({ title: page.title, description: page.description });
          }}
          className={`flex items-center gap-2 h-[50px] rounded-xl ${
            pathName.includes('/dashboard/settings') ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'hover:bg-sidebar-hover text-muted-dark'
          }  rounded-lg px-4`}
        >
          <SVG src={pathName.includes('/dashboard/settings') ? '/icons/sidebar-active-setting.svg' : '/icons/sidebar-setting.svg'} style={{ width: '24px', height: '24px' }} />
          <span className="text-base">Settings</span>
        </Link>
        <button onClick={logout} type="button" className="flex justify-start hover:bg-sidebar-hover items-center gap-2 !py-3 rounded-xl h-[50px] px-4">
          <SVG src={'/icons/sidebar-logout.svg'} style={{ width: '24px', height: '24px' }} />
          <span className="text-sm">Logout</span>
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
