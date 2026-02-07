import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {fetchSubredditsApi} from '../Api/reddit';

export const loadSubreddits = createAsyncThunk(
    'subRedditsSlice/load', async() => {
        return await fetchSubredditsApi();

    }
);

const subRedditsSlice = createSlice({
    name : 'subreddits',
    initialState : {
        list :[],
        isLoading :false,
        error : false 
        

    },
    extraReducers : (builder) => {
        builder 
        .addCase(loadSubreddits.pending , (state) => {
            state.isLoading = true;

        })
        .addCase(loadSubreddits.fulfilled, (state, action) => {
            state.isLoading = false;
            state.list = action.payload;
        })
    
    .addCase (loadSubreddits.rejected,  (state) => {
       state.isLoading  = false;
       state.error = true;
    });
}
})

export default subRedditsSlice.reducer;