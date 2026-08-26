import Home from '@/pages/Home'
import { Route, Routes } from 'react-router-dom'

const AppRoute = () => {
  return (
    <Routes>
        <Route>
      {/* <Route element={<Layout/>}> */}
      <Route path="/" element={<Home />} />
      {/* <Route path="/chat" element={<ChatSystem />} /> */}
      </Route>
    </Routes>  
  )
}

export default AppRoute