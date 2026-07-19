import React from 'react'
import LoginPage from './components/LoginPage/LoginPage.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const App = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <LoginPage />,
      children: [{
        path: "login",
        element: <LoginPage />
      }]
    }
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App