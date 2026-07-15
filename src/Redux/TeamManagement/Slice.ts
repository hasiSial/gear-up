import { customToast } from '@/Common/Components/ShowToast';
import type { CreateTeamMember, teamManagementUser } from '@/pages/Dashboard/manageTeam/Types';
import { createNewTeamMemberHandler, deleteTeamMemberHandler, getTeamMemberDataHandler, updateTeamMemberHandler } from '@/Services/TeamMembers/TeamMember';
import type { Pagination } from '@/Utils/Types';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface editTeamMemberRecordType {
  userId: number;
  firstName: string;
  lastName?: string;
  email: string;
  avatar?: string | null;
}
interface State {
  loading: boolean;
  teamMembers: teamManagementUser[];
  pagination: Pagination;
  isEditTeamMember: boolean;
  editTeamMemberRecord: editTeamMemberRecordType | null;
}

const initialState: State = {
  loading: false,
  teamMembers: [],
  isEditTeamMember: false,
  editTeamMemberRecord: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

// Calls
export const getTeamMembersList = createAsyncThunk('getTeamMembersList', async (data: { page: number; limit: number; query?: string }, { rejectWithValue }) => {
  try {
    const response = await getTeamMemberDataHandler(data.page, data.limit, data.query);
    return response.data?.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const createNewTeamMember = createAsyncThunk('createNewTeamMember', async (data: CreateTeamMember, { rejectWithValue }) => {
  try {
    const response = await createNewTeamMemberHandler(data);
    return response.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const updateTeamMember = createAsyncThunk('updateTeamMember', async (params: { id: number; data: CreateTeamMember }, { rejectWithValue }) => {
  try {
    const response = await updateTeamMemberHandler(params.id, params.data);
    return response.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const deleteTeamMember = createAsyncThunk('deleteTeamMember', async (gymId: number, { rejectWithValue }) => {
  try {
    const response = await deleteTeamMemberHandler(gymId);
    return response.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export // Create slice
const teamManagementSlice = createSlice({
  name: 'teamManagementSlice',
  initialState,
  reducers: {
    setIsEditTeamMember: (state, action) => {
      state.isEditTeamMember = action.payload;
    },

    setEditTeamMemberRecord: (state, action) => {
      state.editTeamMemberRecord = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      //get gym lists
      .addCase(getTeamMembersList.pending, (state) => {
        state.loading = true;
      })
      .addCase(getTeamMembersList.fulfilled, (state, action) => {
        state.teamMembers = action.payload.teamMembers;
        state.pagination = action.payload.pagination;
        state.loading = false;
      })
      .addCase(getTeamMembersList.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { setIsEditTeamMember, setEditTeamMemberRecord } = teamManagementSlice.actions;
export default teamManagementSlice.reducer;
