import React from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import DOMPurify from 'dompurify';
// eslint-disable-next-line import/no-extraneous-dependencies
import InnerHTML from 'dangerously-set-html-content';
import './ChatMessageRenderer.scss';

interface ChatMessageRendererProps {
  message: string;
}

const ChatMessageRenderer: React.FC<ChatMessageRendererProps> = ({
  message,
}) => {
  const allowedScriptUrls = ['https://code.highcharts.com/highcharts.js'];

  DOMPurify.addHook('uponSanitizeElement', (node, data) => {
    if (node.tagName === 'script' && node.src) {
      const isAllowedScript = allowedScriptUrls.includes(node.src);
      if (isAllowedScript) {
        // eslint-disable-next-line no-param-reassign
        data.allowedTags.script = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const sanitizedMessage = DOMPurify.sanitize(message, {
    ADD_TAGS: ['script'],
  });

  return (
    <div
      className="markdown-body"
      style={{ wordWrap: 'break-word', whiteSpace: 'normal' }}
    >
      <InnerHTML html={message} allowRerender />
    </div>
  );
};

export default ChatMessageRenderer;
