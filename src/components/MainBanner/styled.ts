import { keyframes } from '@emotion/react';
import styled from '@emotion/styled';

import { hoverUnderline, MOBILE_MEDIA_QUERY } from '@/src/styles/const';

const blinkingCursor = keyframes`
  0% {
    opacity: 0;
  }

  50% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  margin: 64px 0 44px;
  font-family: GmarketSansLight;

  .react-rotating-text-cursor {
    animation: ${blinkingCursor} 0.8s cubic-bezier(0.68, 0.01, 0.01, 0.99) 0s infinite;
  }

  @media ${MOBILE_MEDIA_QUERY} {
    padding: 0 10px;
    margin: 36px 0 32px;
  }

  .gatsby-image-wrapper {
    position: absolute;
    right: 0;
    top: 0;
    width: 100px;
    border-radius: 24px;
    overflow: hidden;
    @media ${MOBILE_MEDIA_QUERY} {
      display: none;
    }
  }
`;

export const IntroWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  position: relative;
  font-size: 32px;
  line-height: 1.2;

  @media ${MOBILE_MEDIA_QUERY} {
    flex-direction: column;
  }

  strong {
    display: inline-block;
    font-family: GmarketSansMedium;
    .react-rotating-text-cursor {
      font-family: GmarketSansLight;
      font-size: 40px;

      @media ${MOBILE_MEDIA_QUERY} {
        font-size: 27px;
      }
    }
  }

  .react-rotating-text-cursor {
    animation: ${blinkingCursor} 0.8s cubic-bezier(0.68, 0.01, 0.01, 0.99) 0s infinite;
  }
`;

export const Title = styled.h1`
  width: 100%;
  max-width: 540px;
  overflow-wrap: anywhere;
  margin: 0;
  font-size: inherit;
  font-weight: normal;

  .react-rotating-text-cursor {
    font-size: 50px;
    line-height: 35px;
  }

  @media ${MOBILE_MEDIA_QUERY} {
    font-size: clamp(22px, 6vw, 27px);

    .react-rotating-text-cursor {
      font-size: 27px;
      line-height: 27px;
    }
  }
`;

export const Lead = styled.p`
  max-width: 540px;
  margin: 14px 0 0;
  font-size: 16px;
  line-height: 1.7;
  color: ${({ theme }) => theme.color.black60};
`;

export const SocialWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-self: flex-end;
  margin-top: 112px;
  justify-content: space-between;
  align-items: flex-end;

  @media ${MOBILE_MEDIA_QUERY} {
    align-self: flex-start;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 15px;
    margin-top: 10px;
  }
`;

export const SocialButton = styled.a`
  color: ${({ theme }) => theme.color.black100};
  font-size: 18px;
  ${({ theme }) => hoverUnderline(theme)};
`;

export const DropdownButton = styled.div`
  color: ${({ theme }) => theme.color.black100};
  font-size: 18px;
  position: absolute;
  height: 100px;
  bottom: -100px;
  & > div:first-of-type {
    cursor: pointer;
    ${({ theme }) => hoverUnderline(theme)};
  }
  @media ${MOBILE_MEDIA_QUERY} {
    left: 0px;
    align-items: flex-start;
    bottom: -110px;
  }
`;

export const Dropdown = styled.div`
  margin-top: 5px;
  position: absolute;
  gap: 2px;
  display: flex;
  flex-direction: column;
  top: 25px;
  right: 0;
  align-items: flex-end;
  z-index: 30;
  @media ${MOBILE_MEDIA_QUERY} {
    left: 0px;
    align-items: flex-start;
  }
`;

export const BuyMeACoffeeWrapper = styled.div`
  position: absolute;
  top: 300px;
  left: 0;
  z-index: 0;

  @media ${MOBILE_MEDIA_QUERY} {
    top: 270px;
    right: 0;
    left: auto;
  }
`;
