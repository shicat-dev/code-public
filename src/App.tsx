import { Fragment } from "react/jsx-runtime"
import MainRouter from "./routes"

import { useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';;
import {
  WalletModalProvider,
} from '@solana/wallet-adapter-react-ui';
import { BaseModalBackground, ModalProvider } from 'styled-react-modal';
import styled from 'styled-components';
import "@solana/wallet-adapter-react-ui/styles.css";

const FadingBackground = styled(BaseModalBackground)`
  opacity: ${(props) => props.opacity};
  transition: all 0.3s ease-in-out;
`;
import 'bootstrap/dist/css/bootstrap.min.css';
import "@solana/wallet-adapter-react-ui/styles.css";
import { SOLANA_RPC } from "./constants/constants";
function App() {
  const network = WalletAdapterNetwork.Devnet;
  const wallets = useMemo(
    () => [
      // new UnsafeBurnerWalletAdapter(),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [network]
  );
  return (
    <Fragment>
      <ConnectionProvider endpoint={SOLANA_RPC}>
        <WalletProvider wallets={wallets} autoConnect>
          <WalletModalProvider>
            <ModalProvider backgroundComponent={FadingBackground}>
              <MainRouter />
            </ModalProvider>
          </WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
    </Fragment>
  )
}

export default App
