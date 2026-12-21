import { graphql, Link } from 'gatsby';
import React from 'react';

import Built from '../components/Built';
import FeaturedPostColumn from '../components/FeaturedPostColumn';
import MainBanner from '../components/MainBanner';
import Scope from '../components/Scope';
import Seo from '../components/Seo';
import Layout from '../layout';
import PostClass from '../models/post';
import { CATEGORIES } from '../categories';
import { isTranslationSlug, LANG_NAME, LANGS } from '../i18n';
import { AllMarkdownRemark, SiteMetadata } from '../type';

type HomeProps = {
  data: {
    site: { siteMetadata: SiteMetadata };
    allMarkdownRemark: AllMarkdownRemark;
  };
  location: Location;
};

const Home: React.FC<HomeProps> = ({ location, data }) => {
  const posts = data.allMarkdownRemark.edges
    .filter(({ node }) => !isTranslationSlug(node.fields.slug))
    .map(({ node }) => new PostClass(node));

  const { author } = data.site.siteMetadata;

  const recentPosts = posts.slice(0, 3);

  const categoryPosts = CATEGORIES.map(({ title, slug }) => ({
    title,
    posts: posts.filter((post) => post.category === slug),
  })).filter(({ posts }) => posts.length > 0);

  return (
    <Layout location={location}>
      <Seo title='toranalytics · 마케팅 엔지니어' path='/' />
      <MainBanner author={author} />
      <FeaturedPostColumn title='최근 글' posts={recentPosts} fill={false} showDescription />
      <nav aria-label='언어별 전체 글' style={{ margin: '0 0 48px', fontSize: 15, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        <span>전체 글</span>
        {LANGS.map((lang) => (
          <Link key={lang} to={`/${lang}/posts/`} hrefLang={lang} lang={lang} style={{ textDecoration: 'underline' }}>
            {LANG_NAME[lang]}
          </Link>
        ))}
      </nav>

      <Scope />
      <Built />

      {categoryPosts.map(({ title, posts }, i) => (
        <FeaturedPostColumn key={i} title={title} posts={posts} />
      ))}
    </Layout>
  );
};

export default Home;

export const pageQuery = graphql`
  query {
    allMarkdownRemark(sort: { fields: frontmatter___date, order: DESC }) {
      edges {
        node {
          id
          excerpt(pruneLength: 500, truncate: true)
          frontmatter {
            category
            tags
            title
            description
            cover
            lang
            translationKey
            emoji
            date(formatString: "YYYY.MM.DD")
          }
          fields {
            slug
          }
        }
      }
    }

    site {
      siteMetadata {
        siteUrl
        language
        author {
          name
          nickname
          stack
          bio {
            email
            residence
            bachelorDegree
          }
          social {
            github
            linkedIn
            resume
          }
          dropdown {
            velog
            tistory
          }
        }
      }
    }
  }
`;
