import React, { use } from "react";
import { useLoaderData } from "react-router";
import User from "../User/User";

// const Users = ({userPromise}) => {
//   const users = use(userPromise)k
//   console.log('Users Data:', users)
const Users = () => {
  const users = useLoaderData()
  console.log("loaderData",users)



  return (
    <div>
      <h1>Users:{users.length}</h1>
      <div className="border-2 border-green-300 grid grid-cols-3 gap-3">
        {
          users.map(user => <User user={user} ></User>)
        }
      </div>

    </div>
  );
};

export default Users;
