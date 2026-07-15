import { customToast } from '@/Common/Components/ShowToast';
import { commonFileUploadHandler } from '@/Services/Common/Common';
import { createAsyncThunk } from '@reduxjs/toolkit';

// Calls
export const commonFileUpload = createAsyncThunk('commonFileUpload', async (data: any, { rejectWithValue }) => {
  try {
    const response = await commonFileUploadHandler(data);
    return response.data;
  } catch (error: any) {
    customToast.error(error.message);
    return rejectWithValue(error.message);
  }
});
