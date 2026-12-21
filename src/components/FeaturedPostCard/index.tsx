import React from 'react';

import PostClass from '@/src/models/post';

import * as S from './styled';

type FeaturedPostCardProps = {
  post: PostClass;
  showDescription?: boolean;
};

const FeaturedPostCard: React.FC<FeaturedPostCardProps> = ({ post, showDescription }) => {
  const { slug, title, date, emoji, description } = post;

  return (
    <S.Wrapper>
      <S.PostCard to={slug} aria-label={title} lang={post.lang}>
        {emoji && <S.Emoji>{emoji}</S.Emoji>}
        <S.Copy>
          {showDescription && post.cover && <S.Cover src={post.cover} alt='' width='1440' height='900' />}
          <S.Title className='title'>{title}</S.Title>
          {showDescription && description && <S.Description>{description}</S.Description>}
        </S.Copy>
        <S.Date>{date}</S.Date>
      </S.PostCard>
    </S.Wrapper>
  );
};

export default FeaturedPostCard;
