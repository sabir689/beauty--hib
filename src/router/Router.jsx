import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import RootLayOut from "../layout/RootLayOut";
   

   export const router = createBrowserRouter([
    {
        path:'/',
        Component:RootLayOut,
        children:[
            {
                index:true,
                Component:Home
            }
        ]
    }
   ])