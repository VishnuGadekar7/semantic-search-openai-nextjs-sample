// @ts-ignore
import { Server, Sheet } from 'styletron-engine-atomic';
import { styletron } from '../styletron';
import { DocumentContext, Head, Html, Main, NextScript } from 'next/document';
import { Provider as StyletronProvider } from 'styletron-react';
import React from 'react';

const MyDocument = ({ stylesheets }: { stylesheets: Sheet[] }) => {
  return (
    <Html>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <style>{`
          body, html { 
            border: 0; 
            margin: 0; 
            padding: 0;
            width: 100%;
            height: 100%;
            overflow-x: hidden;
          }
          * {
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
          }
          @media screen and (max-width: 767px) {
            input, select, textarea {
              font-size: 16px !important;
            }
          }
        `}</style>
        {stylesheets.map((sheet, i) => (
          <style
            key={i}
            className="_styletron_hydrate_"
            dangerouslySetInnerHTML={{ __html: sheet.css }}
            media={sheet.attrs.media}
            data-hydrate={sheet.attrs['data-hydrate']}
          />
        ))}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
};

MyDocument.getInitialProps = async (ctx: DocumentContext) => {
  const page = await ctx.renderPage({
    // eslint-disable-next-line react/display-name
    enhanceApp: (App: any) => (props: any) =>
    (
      <StyletronProvider value={styletron}>
        <App {...props} />
      </StyletronProvider>
    ),
  });
  const stylesheets = (styletron as Server).getStylesheets() || [];
  return { ...page, stylesheets };
};

export default MyDocument;
