import { customToast } from '@/Common/Components/ShowToast';
import type { UserManagementUser } from '@/pages/Dashboard/UsersManagement/Types';
import { getPaginatedUserManagementDataHandler, getSingleUserDataHandler, getUpdateUserDataHandler, getUserManagementDataHandler } from '@/Services/UserManagement/UserManagement';
import type { Pagination } from '@/Utils/Types';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface State {
  loading: boolean;
  users: UserManagementUser[];
  pagination: Pagination;
}

const initialState: State = {
  loading: false,
  users: [],
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

// Calls
export const getUserManagementList = createAsyncThunk(
  'getUserManagementList',
  async (data: { page: number; limit: number; query?: string; status?: string | null }, { rejectWithValue }) => {
    try {
      const response = await getUserManagementDataHandler(data.page, data.limit, data.query, data.status);
      return response.data?.data || [];
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || 'Something went wrong';
      customToast.error(message);
      return rejectWithValue(message);
    }
  },
);

//get single user
export const getSingleUser = createAsyncThunk('getSingleUser', async (id: number, { rejectWithValue }) => {
  try {
    const response = await getSingleUserDataHandler(id);
    return response.data?.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

//update user status
export const updateUserStatus = createAsyncThunk('updateUserStatus', async (id: number, { rejectWithValue }) => {
  try {
    const response = await getUpdateUserDataHandler(id);
    return response.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const getUserManagementPaginatedList = createAsyncThunk('getUserManagementPaginatedList', async (data: { page: number; limit: number }, { rejectWithValue }) => {
  const { page, limit } = data;
  try {
    const response = await getPaginatedUserManagementDataHandler(page, limit);
    return response.data.data;
  } catch (error: any) {
    customToast.error(error.message);
    return rejectWithValue(error.message);
  }
});

// Create slice
const userManagementSlice = createSlice({
  name: 'userManagementSlice',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //get user lists
      .addCase(getUserManagementList.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUserManagementList.fulfilled, (state, action) => {
        state.users = action.payload.users;
        state.pagination = action.payload.pagination;
        state.loading = false;
      })
      .addCase(getUserManagementList.rejected, (state) => {
        state.loading = false;
      })
      //user status update api
      .addCase(updateUserStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateUserStatus.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(updateUserStatus.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const {} = userManagementSlice.actions;
export default userManagementSlice.reducer;
