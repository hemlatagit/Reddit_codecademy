const api_root = 'https://www.reddit.com';
export const fetchSubredditsApi = async() =>
{
    const res = await fetch(`${api_root}/subreddits.json`);
    const json = await res.json();
    return json.data.children.map(item => item.data);

};

export const fetchPostApi = async(subreddit) => {
    const res = await fetch(`${api_root}${subreddit}.json`);
    const json = await res.json();
    return json.data.children.map (item =>item.data);
}

export const fetchCommentsApi  = async(permalink)=> {
    const res = await fetch(`${api_root}${permalink}.json`);
    const json = await res.json();
    return json[1].data.children.map(item => item.data);

}

 
 

