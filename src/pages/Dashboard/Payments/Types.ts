export interface PaymentUser {
  userId: string;
  username: string;
  avatar: string;
  phone?: string;
  phoneCountryCode?: string;
}
export interface GetPaymentTypes {
  paymentId: number;
  userPaymentId?: number;
  transactionId: string;
  className: string;
  gymName: string;
  amount: string;
  date: Date;
  status: 'Paid' | 'Failed' | 'In Progress' | 'Refunded';
  user: PaymentUser;
}
