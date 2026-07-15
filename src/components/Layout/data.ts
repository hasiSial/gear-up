import type { INavItem } from '@/Utils/Types';
import { PageName } from '@/Utils/Constants';

export const navItems: INavItem[] = [
  {
    title: 'Dashboard',
    link: '/dashboard/home',
    icon: '/icons/sidebar-home.svg',
    iconActive: '/icons/sidebar-active-home.svg',
    pageName: PageName.DASHBOARD,
  },
  {
    title: 'Manage Gym',
    link: '/dashboard/manage-gym',
    icon: '/icons/guidance_gym.svg',
    iconActive: '/icons/active_guidance_gym.svg',
    pageName: PageName.manageGym,
  },
  {
    title: 'Manage Classes',
    link: '/dashboard/manage-classes',
    icon: '/icons/sidebar-manage-classes.svg',
    iconActive: '/icons/sidebar-active-manage-classes.svg',
    pageName: PageName.manageClasses,
  },
  {
    title: 'User Management',
    link: '/dashboard/user-management',
    icon: '/icons/sidebar-user-management.svg',
    iconActive: '/icons/sidebar-active-user-management.svg',
    pageName: PageName.userManagement,
  },
  {
    title: 'Payments',
    link: '/dashboard/payments',
    icon: '/icons/sidebar-wallet.svg',
    iconActive: '/icons/sidebar-wallet-active.svg',
    pageName: PageName.PAYMENTS,
  },
  {
    title: 'Messages',
    link: '/dashboard/messages',
    icon: '/icons/sidebar-message.svg',
    iconActive: '/icons/sidebar-active-message.svg',
    pageName: PageName.messages,
  },
  {
    title: 'Team Management',
    link: '/dashboard/team-management',
    icon: '/icons/sidebar-team-management.svg',
    iconActive: '/icons/sidebar-active-team-management.svg',
    pageName: PageName.teamManagement,
  },
];

export const ApplicationPages = {
  manageGym: {
    title: 'Manage Gyms',
    description: 'Here’s total number of gym you have listed till now.',
  },
  manageClasses: {
    title: 'Manage Classes',
    description: 'Here’s total number of classes you have listed till now.',
  },
  userManagement: {
    title: 'Users Management',
    description: 'Here’s total number of user you have listed till now.',
  },
  payments: {
    title: 'Payments',
    description: 'Here’s total number of your payments.',
  },
  messages: {
    title: 'Messages',
    description: 'Here you can see all of the classes chats.',
  },
  teamManagement: {
    title: 'Team Management',
    description: 'Here you can manage all of your teams member.',
  },
  settings: {
    title: 'Settings',
    description: 'Here you can see all of the settings of platform.',
  },
};
