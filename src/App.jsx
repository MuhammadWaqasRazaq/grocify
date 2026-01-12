import React from "react";
import Home from "./components/Home/Home";
import {createBrowserRouter,RouterProvider} from 'react-router-dom';
import Fruits from "./components/Fruits/Fruits";
import Dairy from "./components/Dairy/Dairy";
import Seafood from "./components/SeaFood/Seafood";
import { Allproducts } from "./components/Allproducts/Allproducts";
import Layout from "./components/Layout/Layout";
import Process from "./components/Process/Process";
import Footer from "./components/Footer/Footer";
export default function App(){
  const router = createBrowserRouter([
    {
      path:'/',
      element:<Layout/>,
      children:[
        {
      path:'/',
      element:<Home/>,
    },{
      path:'/fruits',
      element:<Fruits/>,
    },
    {
      path:'/dairy',
      element:<Dairy/>,
    },
    {
      path:'/seafood',
      element:<Seafood/>,
    },
    {
      path:'/allproducts',
      element:<Allproducts/>,
    },
    {
      path:'/process',
      element:<Process/>
    },{
      path:"/footer",
      element:<Footer/>
    },{
      path:"/contact",
      element:<Footer/>
    }
      ]
    }
    
  ], { basename: '/grocify' });


  return <RouterProvider router={router}/>
}