import React, { Suspense } from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Home/Home";
import Blogs from "../Blogs/Blogs";
import About from "../About/About";
import Posts from "../Posts/Posts";
import Users from "../Users/Users";
import UserDetails from "../UserDetails/UserDetails";

// const userPromise = fetch("https://jsonplaceholder.typicode.com/users").then(
//   (res) => res.json(),
// );

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },

      {
        path: "blog",
        Component: Blogs,
      },

      {
        path: "about",
        Component: About,
      },
      {
        path: "posts",
        Component: Posts,
      },
     
      {
       path: "users",
       loader:()=>fetch('https://jsonplaceholder.typicode.com/users'),
       Component:Users,
       
     },
       {
        path: "/users/:userId",
       loader:({params})=>fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component:UserDetails,
        
      },
    ],
  },
]);
