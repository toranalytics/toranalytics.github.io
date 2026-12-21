import PostClass from '@/src/models/post';

import FeaturedPostCard from '../FeaturedPostCard';
import * as S from './styled';

type FeaturedPostColumnProps = {
  title: string;
  posts: PostClass[];
  fill?: boolean;
  showDescription?: boolean;
};

const FeaturedPostColumn: React.FC<FeaturedPostColumnProps> = ({ title, posts, fill = true, showDescription }) => {
  return (
    <S.Wrapper>
      <S.Title fill={fill ? 'true' : 'false'}>{title}</S.Title>
      {posts.map((post) => (
        <FeaturedPostCard key={post.id} post={post} showDescription={showDescription} />
      ))}
    </S.Wrapper>
  );
};

export default FeaturedPostColumn;
