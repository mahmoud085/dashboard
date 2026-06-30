import { StrictMode } from 'react'
import ReactDom from 'react-dom/client'
import './index.css'
import App from "./App";
import Dashboard from "./pags/dashboard/Dashboard"
import Team from "./pags/team/Team"
import Contacts from "./pags/Contacts/Contacts"
import Invoices from "./pags/Invoices/Invoices"
import Calendar from "./pags/Calendar/Calendar"
import Geography from "./pags/Geography/Geography"
import Profile from "./pags/Profile/Profile"
import Faq from "./pags/FAQ/Faq"
import Pie from "./pags/Pie/Pie"
import Line from "./pags/Line/Line"
import Bar from "./pags/Bar/Bar"

import {
  createBrowserRouter,
  createRoutesFromElements,  
  Route,
  RouterProvider,
} from 'react-router-dom'

const router = createBrowserRouter(
  createRoutesFromElements( 
    <Route path="/" element={<App />}>
      <Route index element={<Dashboard />} /> 
      <Route path='team' element={<Team />} /> 
      <Route path='Contacts' element={<Contacts />} /> 
      <Route path='Invoices' element={<Invoices />} /> 
      <Route path='/Calendar' element={<Calendar />} /> 
      <Route path='/Geography' element={<Geography />} /> 
      <Route path='/profile' element={<Profile />} /> 
      <Route path='/FAQ' element={<Faq />} /> 
      <Route path='/Pie' element={<Pie />} /> 
      <Route path='/Line' element={<Line />} /> 
      <Route path='/Bar' element={<Bar />} /> 
    </Route>
  )
)

ReactDom.createRoot(document.getElementById('root')).render(
  <StrictMode> 
    <RouterProvider router={router} />
  </StrictMode>
)