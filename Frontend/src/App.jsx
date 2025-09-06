import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './component/Home';
import Signup from './component/Signup';
import Login from './component/Login';
import Layout from './component/Layout';

function App() {
   const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/", element: <Home/> },
        { path: "/Signup", element: <Signup/> },
        { path: "/Login", element: <Login /> }
      ]
    }
  ]);

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
