import Layout from '@/components/layout/Layout'
import Index from '@/pages/appointment/Index'
import Home from '@/pages/Home'
import SignIn from '@/pages/SignIn'
import { Route, Routes } from 'react-router-dom'

const AppRoute = () => {
  return (
    <Routes>
        <Route>
      <Route element={<Layout/>}>
      <Route path="/" element={<Home />} />
      <Route path="/book-appointment" element={<Index />} />
      </Route>
      <Route path="/staff-login" element={<SignIn />} />
      {/* <Route path="/chat" element={<ChatSystem />} /> */}
      </Route>
    </Routes>  
  )
}

export default AppRoute