import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";


const Layout = () => {
  return (
<div className="h-screen bg-green-100 m-0 p-0">

      <Navbar />
      <main className="">
        <Outlet />        
      </main>
</div>
  );
};

export default Layout;
