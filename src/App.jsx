import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import WhatWeDo from './Pages/WhatWeDo'
import OurStory from './Pages/OurStory'
import HowWeWork from './Pages/HowWeWork'
import Insights from './Pages/Insights'
import StartAProject from './Pages/StartAProject'
import FAQs from './Pages/FAQs'
import TechStack from './Pages/TechStack'
import Careers from './Pages/Careers'
import PrivacyPolicy from './Pages/PrivacyPolicy'
import TermsAndConditions from './Pages/TermsAndConditions'
import CookiePolicy from './Pages/CookiePolicy'
import Disclaimer from './Pages/Disclaimer'

const App = () => {
  const router= createBrowserRouter([
    {
    path: '/',
    element: <AppLayout/>,
    errorElement: <ErrorPage/>,
    children:[
      {
        path:'/',
        element: <Home/>
      },
      {
        path:'/what-we-do',
        element: <WhatWeDo/>
      },
      {
        path:'/our-story',
        element: <OurStory/>
      },
      {
        path:'/how-we-work',
        element: <HowWeWork/>
      },
      {
        path:'/insights',
        element: <Insights/>
      },
      {
        path:'/start-a-project',
        element: <StartAProject/>
      },
      {
        path:'/faqs',
        element: <FAQs/>
      },
      {
        path:'/careers',
        element: <Careers/>
      },
      {
        path:'/tech-stack',
        element: <TechStack/>
      },
      {
        path:'/privacy-policy',
        element: <PrivacyPolicy/>
      },
      {
        path:'/terms-of-service',
        element: <TermsAndConditions/>
      },
      {
        path:'/cookie-policy',
        element: <CookiePolicy/>
      },
      {
        path:'disclaimer',
        element: <Disclaimer/>
      },
    ]
    }

  ])
  return (
    <div>
     <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App