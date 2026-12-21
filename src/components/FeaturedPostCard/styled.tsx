import styled from '@emotion/styled';
import { Link } from 'gatsby';

import { contentMaxWidth, MOBILE_MEDIA_QUERY } from '@/src/styles/const';

export const Wrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-bottom: 15px;
`;

export const PostCard = styled(Link)`
  display: flex;
  height: 100%;
  width: 100%;
  max-width: ${contentMaxWidth};
  border-radius: 10px;
  cursor: pointer;
  gap: 15px;
  padding: 6px 10px;
  align-items: baseline;

  &:hover {
    background-color: ${({ theme }) => theme.color.gray10};
    @media ${MOBILE_MEDIA_QUERY} {
      background-color: transparent;
    }
  }

  @media ${MOBILE_MEDIA_QUERY} {
    min-height: 50px;
    flex-wrap: wrap;
    row-gap: 6px;
    &:active {
      background-color: ${({ theme }) => theme.color.gray10};
    }
  }
`;

export const Emoji = styled.div`
  font-size: 40px;
  background-color: ${({ theme }) => theme.color.gray10};
  border-radius: 50%;
  width: 60px;
  min-width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 5px;
  box-sizing: border-box;

  @media ${MOBILE_MEDIA_QUERY} {
    font-size: 30px;
    width: 50px;
    min-width: 50px;
    height: 50px;
  }
`;

export const Copy = styled.div`
  flex: 1;
  min-width: 0;
  word-break: keep-all;

  @media ${MOBILE_MEDIA_QUERY} {
    flex-basis: 100%;
  }
`;

export const Cover = styled.img`
  float: left;
  width: 32%;
  margin: 0 20px 8px 0;
  height: auto;

  @media ${MOBILE_MEDIA_QUERY} {
    float: none;
    width: 100%;
    margin: 0 0 14px;
  }
`;

export const Title = styled.div`
  font-size: 18px;
  overflow-wrap: anywhere;
  line-height: 1.5;

  @media ${MOBILE_MEDIA_QUERY} {
    font-size: 16px;
  }
`;

export const Description = styled.p`
  margin: 6px 0 0;
  font-size: 15px;
  font-family: GmarketSansLight;
  line-height: 1.7;
  color: ${({ theme }) => theme.color.black60};
  overflow-wrap: anywhere;
`;

export const Date = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.color.black60};
  font-family: GmarketSansLight;
  margin-left: auto;
  white-space: nowrap;

  @media ${MOBILE_MEDIA_QUERY} {
    font-size: 12px;
  }
`;
