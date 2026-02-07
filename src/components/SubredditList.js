import { useDispatch, useSelector } from "react-redux";
import {loadSubreddits} from '../Subreddits/subRedditsSlice';
import {loadPosts,setSelectedSubreddit } from '../Post/postsSlice';

import { useEffect } from "react";

export default function SubredditList() {
  const dispatch = useDispatch();
  const { list } = useSelector((state) => state.subreddits);

  useEffect(() => {
    dispatch(loadSubreddits());
  }, [dispatch]);

  return (
    <div className="subreddit-list">
      {list.map((sub) => (
        <button
          key={sub.id}
          className="subreddit-btn"
          onClick={() =>
            dispatch(setSelectedSubreddit(`/r/${sub.display_name}`))
          }
        >
          r/{sub.display_name}
        </button>
      ))}
    </div>
  );
}