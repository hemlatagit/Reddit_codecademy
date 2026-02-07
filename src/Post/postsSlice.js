import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {fetchPostApi, fetchCommentsApi} from '../Api/reddit';

export const loadPosts = createAsyncThunk(
    'postsSlice/load', async(subreddit) =>{
       return  await fetchPostApi(subreddit)
    }

);

export const loadComments = createAsyncThunk(
  'postsSlice/comments' , async({postId, permalink}) => {
    const comments = await fetchCommentsApi(permalink);
    return {postId, comments};

  }
  );

    
const postsSlice = createSlice({
    name : 'posts',
    initialState :
    {
        posts : [],
        
        commentsByPostId : {},
        expandedPostId : null,
        
        isLoading :false,
        error :false,
        searchTerm : '' ,
        selectedSubreddit : '/r/popular' 
    },
    reducers : {
        setSearchTerm (state, action) {
            state.searchTerm = action.payload;
        },
        setSelectedSubreddit(state, action) {
            state.selectedSubreddit = action.payload;
            state.searchTerm = '' ;
            state.expandedPostId = null;
        },

        toggleComments(state,action) {
            const postId = action.payload;
            state.expandedPostId= state.expandedPostId === postId ? null:postId;
            
        },
    },

    extraReducers : (builder) => {
        builder
        .addCase(loadPosts.pending, (state) =>  {
            state.isLoading = true;
            
        })
        .addCase(loadPosts.fulfilled, (state,action) => {
            state.isLoading = false;
            state.posts = action.payload;
            
        })
        
        .addCase(loadComments.fulfilled, (state, action) => {
            const {postId, comments} = action.payload;
            state.commentsByPostId[postId] = comments;
            
            state.comments = action.payload;
            
        });
    },
});



export const {setSearchTerm, setSelectedSubreddit, toggleComments} = postsSlice.actions;
export default postsSlice.reducer;