import { configureStore } from "@reduxjs/toolkit";
import postsReducer from '../Post/postsSlice';
import subredditsReducer from '../Subreddits/subRedditsSlice';

export const store = configureStore({
    reducer : {
        subreddits : subredditsReducer,
        posts : postsReducer
    }
});