import { useSelector, useDispatch } from "react-redux";
import { loadPosts} from '../Post/postsSlice';
import { useEffect } from "react";
import PostCard from "./PostCard";

export default function PostList(){
    const dispatch = useDispatch();
    const {
        posts, selectedSubreddit,  
          isLoading, searchTerm } = useSelector((state) => state.posts);

useEffect(()=> {
    dispatch(loadPosts(selectedSubreddit));
}, [dispatch, selectedSubreddit]);

const filteredPosts = posts.filter((post) => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase())

);

if(isLoading) return <p> Loading ...</p>;
return (
    <div>
        {filteredPosts.map((post) => (
            <PostCard key = {post.id} post = {post} />
        ))}

        </div>
);
}


             
                
                     
                      


 