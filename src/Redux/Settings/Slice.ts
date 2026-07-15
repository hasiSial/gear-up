import { customToast } from '@/Common/Components/ShowToast';
import { getAdminBasicSettingsHandler, getAdminSettingMetaHandler, updateAdminBasicSettingsHandler, updateAdminPasswordHandler } from '@/Services/Settings/Settings';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Pagination } from '@/Utils/Types';
import type { MetaSettingResponse, SettingDiscipline } from '@/pages/Dashboard/Settings/Types';
import {
  createAdminSettingDisciplineHandler,
  deleteAdminSettingDisciplineHandler,
  getDisciplineDataHandler,
  updateAdminSettingDisciplineHandler,
} from '@/Services/Disciplines/SettingDiscipline';

interface State {
  loading: boolean;
  pagination: Pagination;
  disciplines: SettingDiscipline[];
  adminSettingMeta: MetaSettingResponse | null;
}

const initialState: State = {
  loading: false,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
  disciplines: [],
  adminSettingMeta: null,
};

export const getAdminBasicSettings = createAsyncThunk('getAdminSettings', async (_, { rejectWithValue }) => {
  try {
    const response = await getAdminBasicSettingsHandler();
    return response.data.data;
  } catch (error: any) {
    customToast.error(error.message);
    return rejectWithValue(error.message);
  }
});

export const getAdminSettingProfileMeta = createAsyncThunk('getAdminSettingProfileMeta', async (_, { rejectWithValue }) => {
  try {
    const response = await getAdminSettingMetaHandler();
    return response.data.data;
  } catch (error: any) {
    customToast.error(error.message);
    return rejectWithValue(error.message);
  }
});

export const updateAdminBasicSettings = createAsyncThunk('updateAdminSettings', async (data: any, { rejectWithValue }) => {
  try {
    const response = await updateAdminBasicSettingsHandler(data);

    return response.data;
  } catch (error: any) {
    customToast.error(error.message);
    return rejectWithValue(error.message);
  }
});

export const updateAdminPassword = createAsyncThunk('updateAdminPassword', async (data: any, { rejectWithValue }) => {
  try {
    const response = await updateAdminPasswordHandler(data);
    return response.data;
  } catch (error: any) {
    customToast.error(error.message);
    return rejectWithValue(error.message);
  }
});

export const getDisciplinesList = createAsyncThunk('disciplines/getList', async (_, { rejectWithValue }) => {
  try {
    const response = await getDisciplineDataHandler();
    return response.data?.data || [];
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || 'Something went wrong';
    customToast.error(message);
    return rejectWithValue(message);
  }
});

export const createAdminSettingDiscipline = createAsyncThunk('createAdminSettingDiscipline', async (data: any, { rejectWithValue }) => {
  try {
    const response = await createAdminSettingDisciplineHandler(data);
    return response.data;
  } catch (error: any) {
    customToast.error(error.message);
    return rejectWithValue(error.message);
  }
});

export const updateAdminSettingDiscipline = createAsyncThunk('updateAdminSettingDiscipline', async (data: { id: number; payload: any }, { rejectWithValue }) => {
  try {
    const response = await updateAdminSettingDisciplineHandler(data.id, data.payload);
    return response.data;
  } catch (error: any) {
    customToast.error(error.message);
    return rejectWithValue(error.message);
  }
});

export const deleteAdminSettingDiscipline = createAsyncThunk('deleteAdminSettingDiscipline', async (id: number, { rejectWithValue }) => {
  try {
    const response = await deleteAdminSettingDisciplineHandler(id);
    return response.data;
  } catch (error: any) {
    customToast.error(error.message);
    return rejectWithValue(error.message);
  }
});

const adminSettingSlice = createSlice({
  name: 'adminSettingSlice',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //get admin setting disciplines
      .addCase(getDisciplinesList.pending, (state) => {
        state.loading = true;
      })
      .addCase(getDisciplinesList.fulfilled, (state, action) => {
        state.disciplines = action.payload;
        state.loading = false;
      })
      .addCase(getDisciplinesList.rejected, (state) => {
        state.loading = false;
      })
      //get admin setting meta lists
      .addCase(getAdminSettingProfileMeta.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAdminSettingProfileMeta.fulfilled, (state, action) => {
        state.adminSettingMeta = action.payload;
        state.loading = false;
      })
      .addCase(getAdminSettingProfileMeta.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const {} = adminSettingSlice.actions;
export default adminSettingSlice.reducer;
