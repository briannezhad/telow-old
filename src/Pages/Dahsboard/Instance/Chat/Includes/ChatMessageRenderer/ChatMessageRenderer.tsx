import React from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import DangerouslySetHtmlMarkdown from './DangerouslySetHtmlMarkdown';
// eslint-disable-next-line import/no-extraneous-dependencies
import 'github-markdown-css';
import './ChatMessageRenderer.scss';

interface ChatMessageRendererProps {
  message: string;
}

const ChatMessageRenderer: React.FC<ChatMessageRendererProps> = ({
  message,
}) => {
  return (
    <div
      className="markdown-body"
      style={{ wordWrap: 'break-word', whiteSpace: 'normal' }}
    >
      <ReactMarkdown rehypePlugins={[rehypeRaw]} remarkPlugins={[remarkGfm]}>
        {message}
      </ReactMarkdown>
      <DangerouslySetHtmlMarkdown html={message} allowRerender />
    </div>
  );
};

export default ChatMessageRenderer;
