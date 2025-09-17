import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import * as S from './index.styled'
import CustomImage from '../../common/CustomImage';
import { CustomButton } from '../../common/CustomButton';
import { useAnchorWallet, useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';
const Header = () => {
  const { disconnect } = useWallet();
  const { setVisible } = useWalletModal();

  const wallet = useAnchorWallet();
  return (
    <>
      {['xxl'].map((expand) => (
        <S.CustomNavbar expand={expand} className="">
          <Container fluid>
            <Navbar.Brand href="/">
              <CustomImage
                image="/brand.svg"
                width="151px"
                height="41px"
              />
            </Navbar.Brand>
            <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-${expand}`}
              aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
              placement="end"
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
                  <CustomImage
                    image="/brand.svg"
                    width="131px"
                    height="32px"
                  />
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav className="justify-content-center align-items-center flex-grow-1 pe-3">
                  <S.NavLink href="#action1">Home</S.NavLink>
                  <S.NavLink href="#action2">About</S.NavLink>
                  <S.NavLink href="#action1">How to buy</S.NavLink>
                  <S.NavLink href="#action2">Memes</S.NavLink>
                  <S.NavLink href="#action1">Exchange</S.NavLink>

                </Nav>
                <Form className="d-flex align-items-center justify-content-center">
                  {
                    wallet && wallet.publicKey ?
                      <CustomButton bgColor="white" width='251px' height="56px" borderRadius='100px' fontSize='24px' lineHeight='32px' fontWeight='600'
                        onClick={() => {
                          disconnect()
                        }}
                      >
                        {
                          wallet.publicKey.toBase58().substring(0, 10) + "..."
                        }
                      </CustomButton>
                      :
                      <CustomButton bgColor="white" width='251px' height="56px" borderRadius='100px' fontSize='24px' lineHeight='32px' fontWeight='600'
                        onClick={() => {
                          setVisible(true)
                        }}
                      >
                        Connect Wallet
                      </CustomButton>
                  }

                </Form>
              </Offcanvas.Body>
            </Navbar.Offcanvas>
          </Container>
        </S.CustomNavbar>
      ))}
    </>
  )
}

export default Header