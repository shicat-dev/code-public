import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from '../components/layout'
import Home from '../pages/home'
import Page404 from '../pages/404'
import { Toaster } from "react-hot-toast"

const MainRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
        </Route>
        <Route path="*" element={<Page404 />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  )
}

export default MainRouter