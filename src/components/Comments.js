import { useDispatch, useSelector } from "react-redux";
import { loadComments } from "../Post/postsSlice";

import { useEffect } from "react";


export default function Comments() {
    const dispatch = useDispatch();
    const {selectedPost, comments} = useSelector(state => state.posts );

    dispatch(loadComments(selectedPost.permaLink));

 }





 if (!selectedPost) return null ;
    return (
        <div className="comments" >
    
            <h2> {selectedPost.title} </h2>


              

             {
                comments.map((c) => (
                    <p key ={c.id}><b>{c.author}</b>: {c.body} </p>

                ))
             }
        </div>
    );
    


