import { GatsbySSR, RenderBodyArgs } from 'gatsby';
import { renderToString } from 'react-dom/server';

// Gatsby 4's React 18 stream can insert NULs between multibyte characters.
export const replaceRenderer: GatsbySSR['replaceRenderer'] = ({ bodyComponent, replaceBodyHTMLString }) => {
  replaceBodyHTMLString(renderToString(bodyComponent));
};

export const onRenderBody = ({ setHeadComponents }: RenderBodyArgs) => {
  // lang is set per page by the Seo component (react-helmet): ko or en
  setHeadComponents([
    <link
      rel='preload'
      href='https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansLight.woff'
      as='font'
      type='font/woff'
      crossOrigin='anonymous'
      key='GmarketSansLight'
    />,
    <link
      rel='preload'
      href='https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansMedium.woff'
      as='font'
      type='font/woff'
      crossOrigin='anonymous'
      key='GmarketSansMedium'
    />,
    <link
      rel='preload'
      href='https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansBold.woff'
      as='font'
      type='font/woff'
      crossOrigin='anonymous'
      key='GmarketSansBold'
    />,
  ]);
};
