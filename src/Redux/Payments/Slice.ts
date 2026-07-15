import { customToast } from '@/Common/Components/ShowToast';
import type { GetPaymentTypes } from '@/pages/Dashboard/Payments/Types';
import { exportPaymentsDataHandler, getPaymentsDataHandler, getPaymentStatsDataHandler, getSinglePaymentDataHandler } from '@/Services/Payments/Payments';
import type { Pagination } from '@/Utils/Types';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface State {
  loading: boolean;
  statsLoading: boolean;
  payments: GetPaymentTypes[];
  stats: {
    totalRevenue: number;
    inProgressAmount: number;
    refundedAmount: number;
    averageBooking: number;
  };
  pagination: Pagination;
}

const initialState: State = {
  loading: false,
  statsLoading: false,
  payments: [],
  stats: {
    totalRevenue: 0,
    inProgressAmount: 0,
    refundedAmount: 0,
    averageBooking: 0,
  },
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

// Calls
export const getPaymentStats = createAsyncThunk('getPaymentStats', async (_, { rejectWithValue }) => {
  try {
    const response = await getPaymentStatsDataHandler();
    return response.data?.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';

    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const getPaymentManagementList = createAsyncThunk(
  'getPaymentManagementList',
  async (data: { page: number; limit: number; query?: string; status?: string | null; gymId?: number; startDate?: Date; endDate?: Date }, { rejectWithValue }) => {
    try {
      const response = await getPaymentsDataHandler(data.page, data.limit, data.query, data.status, data?.gymId, data?.startDate, data?.endDate);
      customToast.success(response?.data?.message);
      return response.data?.data || [];
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || 'Something went wrong';
      customToast.error(message);
      return rejectWithValue(message);
    }
  },
);

export const getSinglePaymentDetail = createAsyncThunk('getSinglePaymentDetail', async (id: number, { rejectWithValue }) => {
  try {
    const response = await getSinglePaymentDataHandler(id);
    customToast.success(response?.data?.message);
    return response.data?.data[0];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const exportPaymentRecords = createAsyncThunk(
  'exportPaymentRecords',
  async (data: { query?: string; status?: string | null; gymId?: number; startDate?: Date; endDate?: Date }, { rejectWithValue }) => {
    try {
      const response = await exportPaymentsDataHandler(data.query, data.status, data?.gymId, data?.startDate, data?.endDate);
      customToast.success(response?.data?.message);
      return response.data?.data || [];
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || 'Something went wrong';
      customToast.error(message);
      return rejectWithValue(message);
    }
  },
);

// Create slice
const paymentsSlice = createSlice({
  name: 'paymentsSlice',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getPaymentStats.pending, (state) => {
        state.statsLoading = true;
      })
      .addCase(getPaymentStats.fulfilled, (state, action) => {
        state.stats.totalRevenue = action.payload.totalRevenue;
        state.stats.inProgressAmount = action.payload.inProgressAmount;
        state.stats.refundedAmount = action.payload.refundedAmount;
        state.stats.averageBooking = action.payload.averageBooking;
        state.statsLoading = false;
      })
      .addCase(getPaymentStats.rejected, (state) => {
        state.loading = true;
      })

      .addCase(getPaymentManagementList.pending, (state) => {
        state.loading = true;
      })
      .addCase(getPaymentManagementList.fulfilled, (state, action) => {
        state.payments = action.payload.data;
        state.pagination = action.payload.pagination;
        state.loading = false;
      })
      .addCase(getPaymentManagementList.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const {} = paymentsSlice.actions;
export default paymentsSlice.reducer;
