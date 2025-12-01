import styled from 'styled-components';

export const InputWrapper = styled.div`
  position: relative;
  input {
    padding-right: 20px;
    box-sizing: border-box;
  }
`;

export const Icon = styled.div`
  cursor: pointer;
  width: fit-content;
  height: fit-content;
  position: absolute;
  right: 0px;
  top: 2px;
  svg {
    display: none;
    &.show {
      display: inline;
    }
  }
  &:hover {
    svg {
      fill: #000000;
      path {
        fill: #000000;
      }
    }
  }
`;

