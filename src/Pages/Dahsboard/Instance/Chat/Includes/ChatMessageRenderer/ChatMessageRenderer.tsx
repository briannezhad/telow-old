/* eslint-disable import/no-extraneous-dependencies */
import React from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import { Tag, TagLabel, Avatar as ChakraAvatar } from '@chakra-ui/react';
import 'github-markdown-css/github-markdown-light.css';
import './ChatMessageRenderer.scss';
import DangerouslySetHtmlMarkdown from './DangerouslySetHtmlMarkdown';

interface ChatMessageRendererProps {
  message: string;
}

interface Mention {
  connect: string;
  image?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any;
}

const extractMentionsFromMessage = (
  message: string
): { parts: (string | Mention[])[]; mentions: Mention[] } => {
  const mentionRegex = /<<<(.*?)>>>/g;
  const parts: (string | Mention[])[] = [];
  let lastIndex = 0;
  let match;

  // eslint-disable-next-line no-cond-assign
  while ((match = mentionRegex.exec(message)) !== null) {
    const textBefore = message.slice(lastIndex, match.index);
    if (textBefore) {
      parts.push(textBefore);
    }

    try {
      const mentionArray: Mention[] = JSON.parse(match[1]);
      parts.push(mentionArray);
    } catch (error) {
      console.error('Failed to parse mention JSON:', error);
    }

    lastIndex = mentionRegex.lastIndex;
  }

  if (lastIndex < message.length) {
    parts.push(message.slice(lastIndex));
  }

  return { parts, mentions: [] };
};

const ChatMessageRenderer: React.FC<ChatMessageRendererProps> = ({
  message,
}) => {
  const { parts } = extractMentionsFromMessage(message);

  return (
    <div
      className="markdown-body"
      style={{ wordWrap: 'break-word', whiteSpace: 'normal' }}
    >
      {parts.map((part) => {
        if (Array.isArray(part)) {
          return part.map((mention) => (
            <Tag
              size="md"
              key={mention.connect}
              bg="white"
              shadow="md"
              borderRadius="full"
              mr={2}
              mt={2}
            >
              <ChakraAvatar
                src={mention.image || ''}
                size="xs"
                mr={3}
                className="avatar-tags"
                name={mention.connect}
              />
              <TagLabel>{mention.connect}</TagLabel>
            </Tag>
          ));
        }
        return (
          <>
            <ReactMarkdown
              key={part}
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
            >
              {part}
            </ReactMarkdown>
            <DangerouslySetHtmlMarkdown html={part} allowRerender />
          </>
        );
      })}
    </div>
  );
};

export default ChatMessageRenderer;
