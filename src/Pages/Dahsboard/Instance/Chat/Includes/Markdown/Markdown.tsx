import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { anOldHope } from 'react-syntax-highlighter/dist/esm/styles/hljs';
// eslint-disable-next-line import/no-extraneous-dependencies
import 'github-markdown-css';
import './Markdown.scss';

const renderers = {
  code: ({ language, value }: { language: string; value: string }) => {
    return (
      <SyntaxHighlighter
        wrapLines={true} 
        style={anOldHope}
        language={language}
        children={value}
      />
    );
  },
};

interface MarkdownRendererProps {
  markdownText: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  markdownText,
}) => {
  return (
    <div className="markdown-body" style={{ wordWrap: 'break-word', whiteSpace: 'normal' }}>
      <ReactMarkdown components={renderers}>{markdownText}</ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
