'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import remarkGfm from 'remark-gfm';
import { MermaidDiagram } from '/src/snippets/components/MermaidDiagram';
import { L } from '/src/frames/layout';
import { cn } from '/src/utils/classnames';

// Import styles
import './MarkdownDoc.scss';

export type PropsT = {
  markdown: string;
  addMb?: boolean;
  title?: string;
};

// Renders a code block: a mermaid block as a diagram, any other block with
// syntax highlighting.
const CodeBlock = (props: React.ComponentProps<'pre'>) => {
  const codeElement = React.Children.only(props.children) as React.ReactElement;
  const className: string = codeElement.props.className ?? '';
  const code = String(codeElement.props.children).replace(/\n$/, '');
  const lang = /language-(\w+)/.exec(className)?.[1];

  if (lang === 'mermaid') {
    return <MermaidDiagram code={code} />;
  }

  return (
    <SyntaxHighlighter
      language={lang ?? 'text'}
      style={oneLight}
      customStyle={{ fontSize: '16px' }}
    >
      {code}
    </SyntaxHighlighter>
  );
};

// Shows a markdown document (such as a scenario) as it looks when it is rendered,
// framed so that the reader sees that it is an example document.
export const MarkdownDoc = (props: PropsT) => {
  return (
    <div className={cn('MarkdownDoc', L.col.banner(), props.addMb ? 'mb-4' : '')}>
      {props.title && <div className="MarkdownDoc__Title">{props.title}</div>}
      <div className="MarkdownDoc__Body">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ pre: CodeBlock }}>
          {props.markdown.trim()}
        </ReactMarkdown>
      </div>
    </div>
  );
};
