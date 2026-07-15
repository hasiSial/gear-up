import { Fragment, type FC, useState } from 'react';
import { Button } from '../ui/button';
import Modalfooter from '../ui/modal/Footer';
import Modal from '../ui/modal/Modal';
import Modalheader from '../ui/modal/Header';
import Modalbody from '../ui/modal/Body';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Icon from '../ui/svg_icon/SvgIcon';
import { EmergencyAlertModalTabs, EmergencyAlertModalTabsTypes } from '@/pages/Dashboard/Home/Utils';
import { Avatar, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { usersList } from '@/Utils/Data';
import CardPagination from '../ui/pagination/CardPagination';

interface Props {
  close: () => void;
}

const Useritem: FC<{ user: { name: string; image: string; phone: string } }> = ({ user }) => {
  return (
    <div className="flex justify-between items-center mb-3">
      <div className="flex items-center gap-2">
        <span className="cursor-pointer">
          <Avatar className="rounded-lg">
            <AvatarImage src={user.image} alt="user" className="object-cover" />
          </Avatar>
        </span>
        <div className="hidden sm:block">
          <p className="text-sm font-semibold">{user.name}</p>
          <p className="text-xs text-gray-700">{user.phone}</p>
        </div>
      </div>

      <div>
        <Badge className="bg-primary-25 text-primary-800 rounded-full py-1 flex gap-2">
          <span className="bg-primary-800 rounded-full h-2 w-2"></span> Remind Members
        </Badge>
      </div>
    </div>
  );
};

const EmergencyAlertModal: FC<Props> = ({ close }) => {
  const [activeTab, setActiveTab] = useState<EmergencyAlertModalTabsTypes>(EmergencyAlertModalTabsTypes.Today);

  return (
    <div>
      <Modal classNames={`md:max-w-[60%] md:min-w-[60%] h-fit overflow-x-auto scrollbar-thin`} closeModal={close}>
        <Fragment>
          <Modalheader
            logoClasses="bg-error"
            customLogo={<Icon icon="/icons/alert-icon.svg" className="text-white" />}
            className="p-4"
            contentLocation="left"
            showCloseButton={true}
            onCloseClick={close}
          >
            <div>
              <h1 className="text-heading font-semibold">Emergency Alert</h1>
              <p className="text-paragraph text-gray-500">Here you can see all of the recent emergency alerts.</p>
            </div>
          </Modalheader>
          <Modalbody fixedHeight={false}>
            <div>
              <Tabs defaultValue={activeTab} className="w-full h-full col-span-12 mb-3">
                <TabsList className="bg-transparent justify-between w-full h-fit">
                  <div className="flex w-full items-center gap-2">
                    {EmergencyAlertModalTabs.map((tab) => (
                      <TabsTrigger key={tab.value} value={tab.value} className="bg-neutral-400 text-paragraph flex-1 px-3 py-2 rounded-full">
                        {tab.name}
                      </TabsTrigger>
                    ))}
                  </div>
                </TabsList>
              </Tabs>

              <div className="grid grid-cols-12 gap-4 h-full">
                <div className="col-span-12 md:col-span-7 h-full">
                  <img src="/images/map-large.png" alt="map-image" className="w-full h-full" />
                </div>
                <div className="col-span-12 md:col-span-5 flex flex-col gap-2">
                  {usersList.map((user, index) => (
                    <Useritem key={index} user={user} />
                  ))}
                  <div className="mt-4">
                    <CardPagination totalPages={20} onPageChange={(page: number) => console.log(page)} />
                  </div>
                </div>
              </div>
            </div>
          </Modalbody>
          <Modalfooter>
            <div className="grid grid-cols-4 w-full gap-3">
              {/* Close Button */}
              <Button onClick={close} type="button" variant={'outline'} className="w-full col-span-1 rounded-xl hover:bg-primary hover:text-white  mt-2 px-5 py-3 h-12">
                Close
              </Button>

              {/* Remind All Members Button */}
              <Button type="button" className="w-full col-span-3 rounded-xl text-white  mt-2 px-5 py-3 h-12">
                Remind All Members
              </Button>
            </div>
          </Modalfooter>
        </Fragment>
      </Modal>
    </div>
  );
};

export default EmergencyAlertModal;
