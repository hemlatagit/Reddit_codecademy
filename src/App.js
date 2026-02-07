import logo from './logo.svg';
import './App.css';
import  { fetchSubredditsApi } from './Api/reddit';
import { useEffect } from 'react';
import Header from './components/Header';
import SubredditListed from './components/SubredditList';
import PostListed from './components/PostList' ;
import Commented from './components/Comments' ;

export default function App() {
  return (
    <div className="app">
      
      <Header />

     <div className="content">
        <main className="posts">
          <PostListed />
        </main>

        <aside className="subreddits">
          <h2 className="sidebar-title">Subreddits</h2>
          <SubredditListed />
        </aside>
      </div>
    </div>
  );
}