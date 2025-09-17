import React, { useState, useRef, useEffect } from 'react';
import { FlexBox } from './FlexBox';
import CustomImage from './CustomImage';
import CustomText from './CustomText';
import { CustomButton } from './CustomButton';
import * as S from './TokenSelector.styled';

interface TokenMetadata {
  mint: string;
  image: string;
  name: string;
  symbol: string;
  price: {
    pricePerToken: number;
    currency: string;
  };
  tokenProgram: string;
  mutable: boolean;
  decimals: number;
}

interface TokenSelectorProps {
  tokens: TokenMetadata[];
  selectedToken: TokenMetadata;
  onTokenSelect: (token: TokenMetadata) => void;
  placeholder?: string;
}

const TokenSelector: React.FC<TokenSelectorProps> = ({
  tokens,
  selectedToken,
  onTokenSelect,
  placeholder = "Select Token"
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTokens, setFilteredTokens] = useState(tokens);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Filter tokens based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredTokens(tokens);
    } else {
      const filtered = tokens.filter(token =>
        token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        token.symbol.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredTokens(filtered);
    }
  }, [searchTerm, tokens]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const handleTokenSelect = (token: TokenMetadata) => {
    onTokenSelect(token);
    setIsOpen(false);
    setSearchTerm('');
  };

  const handleToggleDropdown = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setSearchTerm('');
    }
  };

  return (
    <S.SelectorContainer ref={dropdownRef}>
      <S.SelectedTokenButton onClick={handleToggleDropdown}>
        <FlexBox gap="8px" alignItems="center">
          <CustomImage
            image={selectedToken.image}
            width="24px"
            height="24px"
            borderRadius="100px"
            smWidth="18px"
            smHeight="18px"
          />
          <CustomText fontWeight="700" text={selectedToken.symbol} smFontSize="10.5px" />
          <CustomImage
            image="/images/icons/chevron-down.svg"
            width="12px"
            height="12px"
          />
        </FlexBox>
      </S.SelectedTokenButton>

      {isOpen && (
        <S.DropdownContainer>
          <S.SearchInput
            ref={searchInputRef}
            type="text"
            placeholder="Search tokens..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <S.TokenList>
            {filteredTokens.length > 0 ? (
              filteredTokens.map((token) => (
                <S.TokenItem
                  key={token.mint}
                  onClick={() => handleTokenSelect(token)}
                  $isSelected={token.mint === selectedToken.mint}
                >
                  <FlexBox gap="12px" alignItems="center" justifyContent="space-between">
                    <FlexBox gap="12px" alignItems="center">
                      <CustomImage
                        image={token.image}
                        width="32px"
                        height="32px"
                        borderRadius="100px"
                      />
                      <FlexBox direction="column" alignItems="flex-start">
                        <CustomText
                          text={token.symbol}
                          fontWeight="600"
                          fontSize="14px"
                        />
                        <CustomText
                          text={token.name}
                          fontWeight="400"
                          fontSize="12px"
                          color="#666"
                        />
                      </FlexBox>
                    </FlexBox>
                    <CustomText
                      text={`$${token.price.pricePerToken.toFixed(2)}`}
                      fontWeight="500"
                      fontSize="12px"
                      color="#666"
                    />
                  </FlexBox>
                </S.TokenItem>
              ))
            ) : (
              <S.NoResults>
                <CustomText
                  text="No tokens found"
                  fontWeight="400"
                  fontSize="14px"
                  color="#666"
                />
              </S.NoResults>
            )}
          </S.TokenList>
        </S.DropdownContainer>
      )}
    </S.SelectorContainer>
  );
};

export default TokenSelector;
