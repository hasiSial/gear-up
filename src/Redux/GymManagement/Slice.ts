import { customToast } from '@/Common/Components/ShowToast';
import type { createGym, CreateGymInstructorFormTypes, GymInstructorResponse, gymManagement } from '@/pages/Dashboard/manageGym/Types';
import {
  createNewGymHandler,
  createNewGymInstructorHandler,
  deleteGymCoverImageHandler,
  deleteGymHandler,
  deleteInstructorHandler,
  getGymInstructorDataHandler,
  getGymManagementDataHandler,
  getInstructorByGymIdDataHandler,
  getSingleGymDetailHandler,
  updateGymStatusDataHandler,
  updateSingleGymHandler,
  updateSingleInstructorHandler,
  uploadSingleGymCoverOnUpdateHandler,
} from '@/Services/GymManagement/GymManagement';
import type { Pagination } from '@/Utils/Types';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface State {
  loading: boolean;
  gymInstructorLoading: boolean;
  gyms: gymManagement[];
  selectedGymIds: number[];
  gymInstructors: GymInstructorResponse[];
  pagination: Pagination;
  isEditInstructor?: boolean;
  instructorRecord: GymInstructorResponse | null;
}

const initialState: State = {
  loading: false,
  gymInstructorLoading: false,
  gyms: [],
  selectedGymIds: [],
  gymInstructors: [],
  isEditInstructor: false,
  instructorRecord: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

// Calls
export const getGymManagementList = createAsyncThunk(
  'getGymManagementList',
  async (data: { page: number; limit: number; query?: string; status?: string }, { rejectWithValue }) => {
    try {
      const response = await getGymManagementDataHandler(data.page, data.limit, data.query, data.status);
      return response.data?.data || [];
      // console.log('response-gym:', response?.data?.data?.gyms);
      // return {
      //   gyms: response.data?.data?.gyms || [],
      //   pagination: response.data?.data?.pagination || {},
      // };
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || 'Something went wrong';
      customToast.error(message);
      return rejectWithValue(message);
    }
  },
);

export const CreateNewGym = createAsyncThunk('CreateNewGym', async (data: createGym, { rejectWithValue }) => {
  try {
    const response = await createNewGymHandler(data);
    return response.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const getSingleGymDetail = createAsyncThunk('GetSingleGymDetail', async (id: number, { rejectWithValue }) => {
  try {
    const response = await getSingleGymDetailHandler(id);
    return response.data?.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const updateSingleGym = createAsyncThunk('UpdateSingleGym', async (data: { id: number; payload: any }, { rejectWithValue }) => {
  try {
    const response = await updateSingleGymHandler(data.id, data.payload);
    return response.data;
  } catch (error: any) {
    customToast.error(error?.message ?? 'Something went wrong');
    return rejectWithValue(error?.message ?? 'Something went wrong');
  }
});

export const DeleteGym = createAsyncThunk('DeleteGym', async (gymId: number, { rejectWithValue }) => {
  try {
    const response = await deleteGymHandler(gymId);
    // customToast.success(response?.data?.message || 'Gym deleted successfully');
    return response.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const uploadGymCover = createAsyncThunk('UploadGymCover', async (data: any, { rejectWithValue }) => {
  try {
    const response = await uploadSingleGymCoverOnUpdateHandler(data.gymId, data.coverImagePath);
    // customToast.success(response?.data?.message || 'Cover image uploaded successfully');
    return response.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const deleteGymCoverImage = createAsyncThunk('DeleteGymCoverImage', async (data: { gymId: number; coverId: number }, { rejectWithValue }) => {
  try {
    const response = await deleteGymCoverImageHandler(data.gymId, data.coverId);
    // customToast.success(response?.data?.message || 'Gym cover deleted successfully');
    return response.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const getGymInstructorList = createAsyncThunk(
  'getGymInstructorList',
  async (data: { page: number; limit: number; search?: string; statusFilter?: string }, { rejectWithValue }) => {
    try {
      const response = await getGymInstructorDataHandler(data.page, data.limit, data.search, data.statusFilter);
      return response.data?.data || [];
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || 'Something went wrong';
      customToast.error(message);
      return rejectWithValue(message);
    }
  },
);

export const getInstructorByGymId = createAsyncThunk(
  'getInstructorByGymId',
  async (data: { gymId: number; page: number; limit: number; search?: string; statusFilter?: string }, { rejectWithValue }) => {
    try {
      const response = await getInstructorByGymIdDataHandler(data.gymId, data.page, data.limit, data.search, data.statusFilter);
      // customToast.success(response.data?.message || 'Instructors retrieved successfully');

      return response.data?.data || [];
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || 'Something went wrong';
      customToast.error(message);
      return rejectWithValue(message);
    }
  },
);

export const createNewInstructor = createAsyncThunk('CreateNewInstructor', async (data: CreateGymInstructorFormTypes, { rejectWithValue }) => {
  try {
    const response = await createNewGymInstructorHandler(data);
    return response.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const getSingleInstructorDetail = createAsyncThunk('GetSingleInstructorDetail', async (id: number, { rejectWithValue }) => {
  try {
    const response = await getSingleGymDetailHandler(id);
    return response.data?.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const updateSingleInstructor = createAsyncThunk('UpdateSingleInstructor', async (data: { id: number; payload: any }, { rejectWithValue }) => {
  try {
    const response = await updateSingleInstructorHandler(data.id, data.payload);
    return response.data;
  } catch (error: any) {
    customToast.error(error?.message ?? 'Something went wrong');
    return rejectWithValue(error?.message ?? 'Something went wrong');
  }
});

export const deleteInstructor = createAsyncThunk('DeleteInstructor', async (instructorId: number, { rejectWithValue }) => {
  try {
    const response = await deleteInstructorHandler(instructorId);
    return response.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const updateGymStatus = createAsyncThunk('updateGymStatus', async (data: { id: number; status: string }, { rejectWithValue }) => {
  try {
    const response = await updateGymStatusDataHandler(data.id, data.status);
    return response.data;
  } catch (error: any) {
    customToast.error(error?.response?.data?.message ?? 'Something went wrong');
    return rejectWithValue(error?.response?.data?.message ?? 'Something went wrong');
  }
});

// Create slice
const gymManagementSlice = createSlice({
  name: 'gymManagementSlice',
  initialState,
  reducers: {
    setEditInstructor: (state, action) => {
      state.isEditInstructor = action.payload;
    },
    setInstructorRecord: (state, action) => {
      state.instructorRecord = action.payload;
    },

    setSelectedGymIds: (state, action) => {
      state.selectedGymIds = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      //get gym lists
      .addCase(getGymManagementList.pending, (state) => {
        state.loading = true;
      })
      .addCase(getGymManagementList.fulfilled, (state, action) => {
        state.gyms = action.payload.gyms;
        state.pagination = action.payload.pagination;
        state.loading = false;
      })
      .addCase(getGymManagementList.rejected, (state) => {
        state.loading = false;
      })

      //get gym instructors list
      .addCase(getGymInstructorList.pending, (state) => {
        state.gymInstructorLoading = true;
      })
      .addCase(getGymInstructorList.fulfilled, (state, action) => {
        state.gymInstructors = action.payload.instructors;
        state.pagination = action.payload.pagination;
        state.gymInstructorLoading = false;
      })
      .addCase(getGymInstructorList.rejected, (state) => {
        state.gymInstructorLoading = false;
      })

      //get gym instructors list by gymId
      .addCase(getInstructorByGymId.pending, (state) => {
        state.gymInstructorLoading = true;
      })
      .addCase(getInstructorByGymId.fulfilled, (state, action) => {
        state.gymInstructors = action.payload.instructors;
        state.pagination = action.payload.pagination;
        state.gymInstructorLoading = false;
      })
      .addCase(getInstructorByGymId.rejected, (state) => {
        state.gymInstructorLoading = false;
      })

      //create instructor
      .addCase(createNewInstructor.pending, (state) => {
        state.gymInstructorLoading = true;
      })
      .addCase(createNewInstructor.fulfilled, (state, action) => {
        state.gymInstructorLoading = false;
      })
      .addCase(createNewInstructor.rejected, (state) => {
        state.gymInstructorLoading = false;
      })

      //delete instructor
      .addCase(deleteInstructor.pending, (state) => {
        state.gymInstructorLoading = true;
      })
      .addCase(deleteInstructor.fulfilled, (state, action) => {
        state.gymInstructorLoading = false;
      })
      .addCase(deleteInstructor.rejected, (state) => {
        state.gymInstructorLoading = false;
      });
  },
});

export const { setEditInstructor, setInstructorRecord, setSelectedGymIds } = gymManagementSlice.actions;
export default gymManagementSlice.reducer;
