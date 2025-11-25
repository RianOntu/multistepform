import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  step: 1,
  data: {
    name: '',
    email: '',
    age: '',
    address: '',
    profileImage: '',
    profileImageName:''
  },
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    updateField: (state, action) => {
      state.data = { ...state.data, ...action.payload };
    },
    updateImage: (state, action) => {
      state.data.profileImage = action.payload.image;
      state.data.profileImageName = action.payload.name;
    },
    nextStep: (state) => {
      state.step += 1;
    },
    prevStep: (state) => {
      state.step -= 1;
    },
    resetForm: () => initialState,
  },
});

export const { updateField, nextStep, prevStep, resetForm,updateImage } = formSlice.actions;

export default formSlice.reducer;
