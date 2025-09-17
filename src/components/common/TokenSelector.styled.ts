import styled from "styled-components";

export const SelectorContainer = styled.div`
  position: relative;
  width: 100%;
`;

export const SelectedTokenButton = styled.button`
  border-radius: 100px;
  background: #FFFBD2;
  border: 1px solid #000;
  padding: 8px 12px;
  cursor: pointer;
  width: 100%;
  min-width: 101px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: #FFF8B3;
  }

  &:active {
    transform: translateY(1px);
  }

  @media screen and (max-width: 768px) {
    min-width: 100px;
    padding: 6px 10px;
  }
`;

export const DropdownContainer = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #000;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  margin-top: 4px;
  max-height: 300px;
  overflow: hidden;
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: none;
  border-bottom: 1px solid #e0e0e0;
  outline: none;
  font-size: 14px;
  font-family: 'Asap', sans-serif;

  &::placeholder {
    color: #999;
  }

  &:focus {
    border-bottom-color: #000;
  }
`;

export const TokenList = styled.div`
  max-height: 200px;
  overflow-y: auto;
  padding: 8px 0;
`;

export const TokenItem = styled.div<{ $isSelected: boolean }>`
  padding: 12px 16px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  background-color: ${props => props.$isSelected ? '#f0f0f0' : 'transparent'};

  &:hover {
    background-color: ${props => props.$isSelected ? '#e8e8e8' : '#f8f8f8'};
  }

  &:active {
    background-color: #e0e0e0;
  }
`;

export const NoResults = styled.div`
  padding: 20px 16px;
  text-align: center;
`;
