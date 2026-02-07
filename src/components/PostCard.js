import { useDispatch, useSelector } from "react-redux";
import { toggleComments, loadComments } from "../Post/postsSlice";

export default function PostCard({post}) {
    const dispatch = useDispatch();

    const {expandedPostId, commentsByPostId} = useSelector((state) => state.posts);



const isOpen = expandedPostId === post.id;
const comments = commentsByPostId[post.id];
const handleClick = () => {
    dispatch(toggleComments(post.id));

    if(!comments) {
        dispatch(loadComments({
            postId : post.id,
            permalink : post.permalink,
        }));
    }
};

let imageUrl = null;
if(post.preview?.images?.[0]?.source?.url){
    imageUrl = post.preview.images[0].source.url.replace(/&amp;/g, "&");

}

return(
    <div className="post">
        <h3> {post.title}</h3>
        {imageUrl  && (
        <img 
        src={imageUrl}
        alt ="post"
        style = {{
            width :"100%",
            maxHeight : "400px",
            objectFit : "cover",
            marginBottom : "10px",
            borderRadius : "8px"
        }}
        />
        )}
        <p>👍 {post.score} </p>

        <span 
        style = {{ cursor: "pointer", color:"blue"}}
    onClick = {handleClick}
>
💬 {post.num_comments}

</span>

{isOpen && comments && (
    <div className="comments">
    {comments.map((c) => (
        <p key = {c.id}>
            <b>{c.author}</b> : {c.body}
        </p>
    ))}
    </div>
)}



    </div>
);
}

