import { Outlet } from "react-router-dom"
import GlobalStyle from "../../styles/globalStyles"

import styled from "styled-components"
import Header from "./Header"
import Footer from "./Footer"

const LayoutStyle = styled.div`
  position: relative;
`

const Layout: React.FC = () => {
  return (
    <LayoutStyle>
      <Header />
      <Outlet />
      <Footer />
      <GlobalStyle />
    </LayoutStyle>
  )
}

export default Layout