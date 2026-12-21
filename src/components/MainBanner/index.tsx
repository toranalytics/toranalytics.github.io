import { useState } from 'react';

import { Author } from '@/src/type';

import Image from '../Image';
import * as S from './styled';

type MainBannerProps = {
  author: Author;
};

const MainBanner: React.FC<MainBannerProps> = ({ author }) => {
  const { social, name, dropdown } = author;

  const [isDropdownOpened, setIsDropdownOpened] = useState(false);

  return (
    <S.Wrapper>
      <S.IntroWrapper>
        <div>
          <S.Title>마케팅 엔지니어 <strong>{name}</strong></S.Title>
          <S.Lead>광고 기획부터 소재 제작, 집행, 분석까지 혼자 맡습니다. 반복되는 일을 자동화하면서 발견한 오류와 확인 방법을 씁니다.</S.Lead>
        </div>
        <Image alt='' src='thumbnail.png' />
        <S.SocialWrapper>
          {Object.keys(social).map(
            (link, index) =>
              social[link as keyof typeof social] && (
                <S.SocialButton key={index} target='_blank' href={social[link as keyof typeof social]}>
                  {link}
                </S.SocialButton>
              ),
          )}
          {/* space-between을 위한 빈 div */}
          <div />
          {Object.values(dropdown).some(Boolean) && (
            <S.DropdownButton onMouseLeave={() => setIsDropdownOpened(false)}>
              <div onMouseEnter={() => setIsDropdownOpened(true)}>etc.</div>
              {isDropdownOpened && (
                <S.Dropdown>
                  {Object.keys(dropdown).map(
                    (link, index) =>
                      dropdown[link as keyof typeof dropdown] && (
                        <S.SocialButton key={index} target='_blank' href={dropdown[link as keyof typeof dropdown]}>
                          {link}
                        </S.SocialButton>
                      ),
                  )}
                </S.Dropdown>
              )}
            </S.DropdownButton>
          )}
        </S.SocialWrapper>
      </S.IntroWrapper>
    </S.Wrapper>
  );
};

export default MainBanner;
