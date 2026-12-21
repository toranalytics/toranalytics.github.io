import { GatsbySSR, RenderBodyArgs } from 'gatsby';
import { renderToString } from 'react-dom/server';
import { Helmet } from 'react-helmet';

// Gatsby 4's React 18 stream can insert NULs between multibyte characters.
// Read Helmet right after this page renders. Gatsby awaits replaceRenderer before onRenderBody,
// so gatsby-plugin-react-helmet's later read could take another page's head.
// 레퍼런스: gatsby-plugin-react-helmet@5 src/gatsby-ssr.js, gatsby@4.25.7 cache-dir/static-entry.js
export const replaceRenderer: GatsbySSR['replaceRenderer'] = ({
  bodyComponent,
  replaceBodyHTMLString,
  setHeadComponents,
  setHtmlAttributes,
  setBodyAttributes,
}) => {
  replaceBodyHTMLString(renderToString(bodyComponent));
  const helmet = Helmet.renderStatic();
  setHtmlAttributes(helmet.htmlAttributes.toComponent());
  setBodyAttributes(helmet.bodyAttributes.toComponent());
  const title = helmet.title.toComponent() as unknown as { props?: { children?: unknown } }[];
  const components = [
    helmet.link.toComponent(),
    helmet.meta.toComponent(),
    helmet.noscript.toComponent(),
    helmet.script.toComponent(),
    helmet.style.toComponent(),
    helmet.base.toComponent(),
  ];
  setHeadComponents(title?.[0]?.props?.children ? [title, ...components] : components);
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
