import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import{ routerApp } from './routers/routerApp'
import TarjetaServicio from './components/TarjetaServicio'
import Footer from './components/Footer'
import Header from './components/Header'
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";





createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header/>
    <RouterProvider router={createBrowserRouter(routerApp)}/>
    {/* <TarjetaServicio/> */}
    <Footer/>
    

    
  </StrictMode>,
);
