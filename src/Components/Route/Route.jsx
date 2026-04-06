import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Home/Home";
import Blogs from "../Blogs/Blogs";
import About from "../About/About";
import Posts from "../Posts/Posts";
import Users from "../Users/Users";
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
        Component: Users,
      },
    ],
  },
]);
