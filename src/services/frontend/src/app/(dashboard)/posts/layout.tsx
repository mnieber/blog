'use client';

import { MDXProvider } from '@mdx-js/react';
import React from 'react';
import { CodeSnippet } from '/src/snippets/components/CodeSnippet';
import { MarkdownDoc } from '/src/snippets/components/MarkdownDoc';
import { TabView } from '/src/snippets/components/TabView';

export type PropsT = React.PropsWithChildren<{}>;

const PostLayout = (props: PropsT) => {
  const components = {
    CodeSnippet: CodeSnippet,
    MarkdownDoc: MarkdownDoc,
    TabView: TabView,
  };

  return <MDXProvider components={components}>{props.children}</MDXProvider>;
};

export default PostLayout;
