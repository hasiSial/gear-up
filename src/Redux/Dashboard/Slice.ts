import { customToast } from '@/Common/Components/ShowToast';
import { getDasboardDataHandler } from '@/Services/Home/Dashboard';
import type { Pagination } from '@/Utils/Types';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface State {
  loading: boolean;
  topPerformanceGym: any;
  topPerformanceUsers: any;
  bookingOverTime: any;
  revenueByGym: any;
  topDisciplines: any;
  userGrowth: any;
  stats: {
    todayBooking: string;
    activeGyms: string;
    totalClassListed: string;
    totalRevenue: string;
  };
  pagination: Pagination;
}

const initialState: State = {
  loading: false,
  topPerformanceGym: [],
  topPerformanceUsers: [],
  bookingOverTime: [],
  revenueByGym: [],
  topDisciplines: [],
  userGrowth: [],
  stats: {
    todayBooking: '0',
    activeGyms: '0',
    totalClassListed: '0',
    totalRevenue: '0',
  },
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

// Calls
export const getDashboardRecords = createAsyncThunk(
  'getDashboardRecords',
  async (data: { filter?: string | null; startDate?: Date | null; endDate?: Date | null }, { rejectWithValue }) => {
    try {
      const response = await getDasboardDataHandler(data.filter, data?.startDate, data?.endDate);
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
const dashboardSlice = createSlice({
  name: 'dashboardSlice',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getDashboardRecords.pending, (state) => {
        state.loading = true;
      })
      .addCase(getDashboardRecords.fulfilled, (state, action) => {
        state.stats.todayBooking = action.payload.todayBooking;
        state.stats.activeGyms = action.payload.activeGyms;
        state.stats.totalClassListed = action.payload.totalClassListed;
        state.stats.totalRevenue = action.payload.totalRevenue;
        state.topPerformanceGym = action.payload.topPerformanceGym;
        state.topPerformanceUsers = action.payload.topPerformanceUsers;
        state.topPerformanceGym = action.payload.topPerformanceGym;
        state.bookingOverTime = action.payload.bookingOverTime;
        state.revenueByGym = action.payload.revenueByGym;
        state.topDisciplines = action.payload.topDisciplines;
        state.userGrowth = action.payload.userGrowth;
        state.pagination = action.payload.pagination;
        state.loading = false;
      })
      .addCase(getDashboardRecords.rejected, (state) => {
        state.loading = true;
      });
  },
});

export const {} = dashboardSlice.actions;
export default dashboardSlice.reducer;
