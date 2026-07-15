'use client';
import { usePage } from '@/Providers/PageProvider';
import PageHeader from './PageHeader';
import UserNav from './UserNav';
import { SidebarTrigger } from '@/components/ui/sidebar';
import SVG from 'react-inlinesvg';
import Icon from '@/components/ui/svg_icon/SvgIcon';

interface HeaderProps {
  showExpandButton?: boolean;
}

const Header = ({ showExpandButton = true }: HeaderProps) => {
  const { pageInfo } = usePage();
  return (
    <div className="max-h-[76px] py-4 px-4 md:px-6 flex border-b-2 bg-text-950 border-theme-border justify-between items-center">
      {showExpandButton && (
        <SidebarTrigger className="sm:hidden cursor-pointer border-2 rounded-[4px] border-textLight-25">
          {/* <SVG src="/icons/bars.svg" style={{ width: '24px', height: '24px' }} /> */}
          <Icon icon="/icons/bars.svg" className="text-primary-25" fill={true} />
        </SidebarTrigger>
      )}

      <div className="hidden md:block">
        <PageHeader
          backButton={pageInfo.backButton}
          withBackButton={pageInfo.withBackButton}
          withDescription={pageInfo.withDescription}
          title={pageInfo.title}
          description={pageInfo.description}
        />
      </div>
      <UserNav />
    </div>
  );
};

export default Header;
