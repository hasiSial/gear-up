import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { usePage } from '@/Providers/PageProvider';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaArrowLeftLong } from 'react-icons/fa6';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { getPaymentStatusBadge, paymentDetailInfo } from '../Utils';
import NextImage from '@/components/ui/nextImage/NextImage';
import { usePaymentActionManager } from '../PaymentActionManager';
import Loader from '@/components/ui/loader/Loader';
import { formatSeparate } from '@/Utils/Helpers';

const BackButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <Button className="w-[40px] h-[40px] bg-text-700 hover:bg-text-800 border border-text-500 text-textLight-25 rounded-xl" onClick={onClick}>
      <FaArrowLeftLong size={20} />
    </Button>
  );
};

const InfoBlock = ({ label, value, valueColor = 'text-textLight-25' }: { label: string; value: string; valueColor?: string }) => (
  <div className="w-full flex flex-col">
    <span className="text-sm font-normal text-text-25">{label}</span>
    <span className={`text-base font-bold ${valueColor}`}>{value}</span>
  </div>
);

const ViewPaymentPage = () => {
  const { pageInfo, setPageInfo } = usePage();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { handleGetSinglePayment, singlePaymentRecord, loading } = usePaymentActionManager();

  useEffect(() => {
    setPageInfo({
      title: 'Payment Detail',
      description: 'Here you can see the payment details.',
      withBackButton: true,
      withDescription: true,
      backButton: <BackButton onClick={() => navigate(-1)} />,
    });
  }, []);

  useEffect(() => {
    if (id) {
      handleGetSinglePayment(Number(id));
    }
  }, [id]);

  return (
    <>
      {loading && <Loader />}
      <div className="flex flex-col items-center px-4 py-8">
        <Card className="w-full max-w-[780px] h-auto bg-text-950 p-4 sm:p-6 border border-text-500">
          <CardHeader className="p-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                <Icon icon="/icons/wallet-outline.svg" className="text-primary" stroke />
              </span>
              <CardTitle className="text-cardHeading text-lg sm:text-xl">Payment Detail</CardTitle>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium text-center ${getPaymentStatusBadge(
                singlePaymentRecord?.paymentStatus as 'Paid' | 'Failed' | 'In Progress' | 'Refunded',
              )}`}
            >
              {singlePaymentRecord?.paymentStatus ? formatSeparate(singlePaymentRecord.paymentStatus) : 'Unknown'}
            </span>
          </CardHeader>

          <CardContent className="p-0 mt-8 space-y-8">
            <div className="flex justify-center items-center">
              <NextImage image={singlePaymentRecord ? singlePaymentRecord?.userProfile : ''} classNames="w-[120px] h-[120px] sm:w-[164px] sm:h-[164px] object-cover" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {paymentDetailInfo(singlePaymentRecord).map((item, index) => (
                <InfoBlock key={index} label={item.label} value={item.value} valueColor={item.valueColor} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default ViewPaymentPage;
