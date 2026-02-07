import { useDispatch, useSelector } from "react-redux";
import {setSearchTerm} from '../Post/postsSlice';
import { useState, useEffect } from "react";


import React from 'react';
import './Header.css';

export default function Header() {
  const dispatch = useDispatch();
  const term = useSelector((state) => state.posts.searchTerm);
  const [input, setInput] = useState("");

  useEffect(() => {
    setInput(term);
  }, [term]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearchTerm(input));
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo-text">
          Reddit<span>Minimal</span>
        </div>
      </div>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search Reddit"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </form>

      <div className="header-right" />
    </header>
  );
}
