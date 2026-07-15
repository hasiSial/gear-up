import { customToast } from '@/Common/Components/ShowToast';
import type { ClassStatus, CreateClassManagementTypes } from '@/pages/Dashboard/manageClasses/Types';
import {
  createNewClassHandler,
  deleteClassHandler,
  getClassGymDataHandler,
  getClassGymDetailDataHandler,
  getClassManagementDataHandler,
  getSingleClassDataHandler,
  updateClassStatusDataHandler,
  updateSingleClassDataHandler,
} from '@/Services/ClassManagement/ClassManagement';
import type { Pagination } from '@/Utils/Types';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface State {
  loading: boolean;
  classes: any[];
  pagination: Pagination;
}

const initialState: State = {
  loading: false,
  classes: [],
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

// Calls
export const getClassManagementList = createAsyncThunk(
  'GetClassManagementList',
  async (data: { page: number; limit: number; query?: string; status?: string; gymId?: number }, { rejectWithValue }) => {
    try {
      const response = await getClassManagementDataHandler(data.page, data.limit, data.query, data.status, data?.gymId);
      return response.data?.data || [];
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || 'Something went wrong';
      customToast.error(message);
      return rejectWithValue(message);
    }
  },
);

export const getClassGymList = createAsyncThunk('GetClassGymList', async (_, { rejectWithValue }) => {
  try {
    const response = await getClassGymDataHandler();
    return response.data?.data || [];
  } catch (error: any) {
    customToast.error(error.message);
    return rejectWithValue(error.message);
  }
});

export const getClassGymDetail = createAsyncThunk('GetClassGymDetail', async (id: number, { rejectWithValue }) => {
  try {
    const response = await getClassGymDetailDataHandler(id);
    return response?.data?.data;
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(error.message);
    return rejectWithValue(error.message);
  }
});

export const CreateNewClass = createAsyncThunk('CreateNewGym', async (data: CreateClassManagementTypes, { rejectWithValue }) => {
  try {
    const response = await createNewClassHandler(data);
    return response.data?.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const getSingleClassDetail = createAsyncThunk('getSingleClassDetail', async (id: number, { rejectWithValue }) => {
  try {
    const response = await getSingleClassDataHandler(id);
    return response.data?.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const updateSingleClass = createAsyncThunk('updateSingleClass', async (data: { id: number; payload: any }, { rejectWithValue }) => {
  try {
    const response = await updateSingleClassDataHandler(data.id, data.payload);
    console.log('edit-response:',response)
    return response.data;
  } catch (error: any) {
    customToast.error(error?.message ?? 'Something went wrong');
    return rejectWithValue(error?.message ?? 'Something went wrong');
  }
});

export const updateClassStatus = createAsyncThunk('updateClassStatus', async (data: { id: number; status: ClassStatus }, { rejectWithValue }) => {
  try {
    const response = await updateClassStatusDataHandler(data.id, data.status);
    return response.data;
  } catch (error: any) {
    customToast.error(error?.response?.data?.message ?? 'Something went wrong');
    return rejectWithValue(error?.response?.data?.message ?? 'Something went wrong');
  }
});
export const DeleteClass = createAsyncThunk('DeleteClass', async (gymId: number, { rejectWithValue }) => {
  try {
    const response = await deleteClassHandler(gymId);
    return response.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export // Create slice
const classManagementSlice = createSlice({
  name: 'classManagementSlice',
  initialState,
  reducers: {
    // setEditInstructor: (state, action) => {
    //   state.isEditInstructor = action.payload;
    // },
  },
  extraReducers: (builder) => {
    builder
      //get gym lists
      .addCase(getClassManagementList.pending, (state) => {
        state.loading = true;
      })
      .addCase(getClassManagementList.fulfilled, (state, action) => {
        state.classes = action.payload.data;
        state.pagination = action.payload.pagination;
        state.loading = false;
      })
      .addCase(getClassManagementList.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const {} = classManagementSlice.actions;
export default classManagementSlice.reducer;
