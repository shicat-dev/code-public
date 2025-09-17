import { useState, useCallback, useRef, useEffect } from 'react'
import { CustomButton } from '../../../common/CustomButton'
import CustomImage from '../../../common/CustomImage'
import CustomText from '../../../common/CustomText'
import { FlexBox } from '../../../common/FlexBox'
import TokenSelector from '../../../common/TokenSelector'
import * as S from './index.styled'
import { STANDARD_TOKENS } from '../../../../constants/constants'
import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import useBalances from '../../../../hooks/useBalances'
import toast from 'react-hot-toast'
import {
  jupiterSwap
} from '../../../../helper/swap'
import { simulateJupiterSwap } from '../../../../helper/simulateSwap'

const ExchangeCoin: React.FC = () => {
  const [baseAmount, setBaseAmount] = useState("0.00")
  const [quoteAmount, setQuoteAmount] = useState("0.00")
  const [baseToken, setBaseToken] = useState<TokenMetadata>(STANDARD_TOKENS[0]);
  const [quoteToken, setQuoteToken] = useState<TokenMetadata>(STANDARD_TOKENS[1]);
  const [loading, setLoading] = useState(false);
  const wallet = useWallet();
  const { connection } = useConnection()
  
  // Add debouncing to prevent memory leaks
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const isMountedRef = useRef(true);

  const { balance } = useBalances(
    wallet?.publicKey ? wallet.publicKey.toBase58() : ""
  );

  // Cleanup on unmount and periodic cleanup
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // Periodic cleanup to prevent memory buildup
  useEffect(() => {
    const cleanupInterval = setInterval(() => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
        debounceTimeoutRef.current = null;
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
    }, 10000); // Cleanup every 10 seconds

    return () => clearInterval(cleanupInterval);
  }, []);

  const getTokenBalance = useCallback((token: TokenMetadata) => {
    if (token.mint === STANDARD_TOKENS[0].mint) {
      return balance?.sol || 0;
    } else if (token.mint === STANDARD_TOKENS[1].mint) {
      return balance?.usdc || 0;
    }
    // For other tokens, you would need to implement balance fetching
    // For now, return 0 as a placeholder
    return 0;
  }, [balance]);

  const handleSwap = useCallback(async () => {
    if (!connection) return;
    console.log("calling handleSwap...")
    const amount = parseFloat(baseAmount);
    console.log("amount", amount)
    console.log("balance", balance)

    const tokenBalance = getTokenBalance(baseToken);
    if (amount > tokenBalance) {
      toast.error(`Insufficient ${baseToken.symbol} balance`);
      return;
    }

    setLoading(true);
    jupiterSwap(
      wallet,
      baseToken.mint,
      baseToken.decimals,
      quoteToken.mint,
      amount,
      (result: string) => {
        console.log("==> jupiterSwap completed", result);
        toast.success(`Successfully swapped`);
        setLoading(false);
      },
      (error: string) => {
        console.log("==> jupiterSwap failed");
        toast.error(`Swap failed: ${error}`);
        setLoading(false);
      }
    )
  }, [quoteToken, baseToken, baseAmount, balance, connection, getTokenBalance, wallet]);

  const handleSwitch = () => {
    setBaseToken(quoteToken);
    setQuoteToken(baseToken);
    setQuoteAmount(baseAmount);
    setBaseAmount(quoteAmount);
  };

  const handleQuoteChanged = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Regular expression to allow floats with optional decimal places
    const floatRegex = /^\d*\.?\d*$/;

    if (floatRegex.test(value) || value === "") {
      setQuoteAmount(value);
    } else {
      e.preventDefault();
    }
  };

  const handleBaseChanged = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Regular expression to allow floats with optional decimal places
    const floatRegex = /^\d*\.?\d*$/;

    if (floatRegex.test(value) || value === "") {
      setBaseAmount(value);
      
      // Clear previous timeout
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
      
      // Abort previous request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      
      // Only simulate if value is not empty and is a valid number
      if (value !== "" && !isNaN(parseFloat(value))) {
        // Debounce the API call to prevent memory leaks
        debounceTimeoutRef.current = setTimeout(() => {
          // Check if component is still mounted
          if (!isMountedRef.current) return;
          
          // Create new abort controller for this request
          abortControllerRef.current = new AbortController();
          
          simulateJupiterSwap(
            wallet, 
            baseToken.mint, 
            baseToken.decimals, 
            quoteToken.mint, 
            quoteToken.decimals, 
            parseFloat(value), 
            (amountOut: string) => {
              // Only update if component is still mounted
              if (isMountedRef.current) {
                setQuoteAmount(amountOut)
              }
            }
          );
        }, 1000); // Increased to 1000ms debounce
      } else if (value === "") {
        setQuoteAmount("0.00");
      }
    } else {
      e.preventDefault();
    }
  };

  return (
    <S.PageStyle>
      {/* <CustomImage
        image="/images/cat_exchange_1.png"
        position='absolute'
        left="0px"
        top="0px"
      />
      <CustomImage
        image="/images/cat_exchange_2.png"
        position='absolute'
        right="0px"
        top="0px"
      />
      <CustomImage
        image="/images/cat_exchange_3.png"
        position='absolute'
        right="0px"
        bottom="0px"
      />
      <CustomImage
        image="/images/cat_exchange_4.png"
        position='absolute'
        left="0px"
        bottom="0px"
      /> */}
      <FlexBox>
        <FlexBox maxWidth='1440px' padding="106px 30px" position='relative' justifyContent='center' alignItems='center' smAlignItems='center' smPadding='128px 30px'>
          <FlexBox maxWidth='630px' direction="column" alignItems='center'>
            <S.Title>
              Exchange your coin now
            </S.Title>
            <FlexBox direction='column' alignItems='center' gap="16px" marginTop='32px' smMarginTop='24px'>
              {/** Base Coin Select */}
              <S.CoinSelectBox>
                <FlexBox justifyContent='space-between'>
                  <CustomText
                    text="Coin Select"
                    fontWeight='700'
                    smFontSize='10.5px'
                  />
                </FlexBox>
                <FlexBox justifyContent='space-between' alignItems='center' smDirection='row'>
                  <S.AmountInput
                    value={baseAmount}
                    onChange={handleBaseChanged}
                  />
                  <TokenSelector
                    tokens={STANDARD_TOKENS}
                    selectedToken={baseToken}
                    onTokenSelect={setBaseToken}
                  />
                </FlexBox>
                <FlexBox justifyContent='end'>
                  <CustomText
                    text={`Balance: ${getTokenBalance(baseToken).toFixed(4)} ${baseToken.symbol}`}
                    fontSize="12px"
                    color="#666"
                  />
                </FlexBox>
              </S.CoinSelectBox>
              {/** Switch button */}
              <S.SwitchButton onClick={handleSwitch}>
                <CustomImage
                  image="/images/icons/switch.svg"
                />
              </S.SwitchButton>
              {/** Quote Coin Select */}
              <S.CoinSelectBox>
                <FlexBox justifyContent='space-between'>
                  <CustomText
                    text="Coin Select"
                    fontWeight='700'
                    smFontSize='10.5px'
                  />
                </FlexBox>
                <FlexBox justifyContent='space-between' alignItems='center' smDirection='row'>
                  <S.AmountInput
                    value={quoteAmount}
                    onChange={handleQuoteChanged}
                  />
                  <TokenSelector
                    tokens={STANDARD_TOKENS}
                    selectedToken={quoteToken}
                    onTokenSelect={setQuoteToken}
                  />
                </FlexBox>
                <FlexBox justifyContent='end'>
                  <CustomText
                    text={`Balance: ${getTokenBalance(quoteToken).toFixed(4)} ${quoteToken.symbol}`}
                    fontSize="12px"
                    color="#666"
                  />
                </FlexBox>
              </S.CoinSelectBox>
            </FlexBox>
            <FlexBox direction="column" gap="24px" alignItems=
              "center" marginTop='32px'>

              <CustomButton width='100%' height="48px" border="1px solid #000" fontSize='16px' smWidth='100%' smHeight='36px' smFontSize='14px'
                onClick={() => {
                  handleSwap()
                }}>
                {
                  loading ? 'EXCHANGING...' : 'EXCHANGE'
                }
              </CustomButton>
              <S.TermPolicy>
                By using the site and creating an exchange, you agree to the SHICAT’s Terms of Services and Privacy Policy
              </S.TermPolicy>
            </FlexBox>
          </FlexBox>
        </FlexBox>
      </FlexBox>
    </S.PageStyle>
  )
}

export default ExchangeCoin
