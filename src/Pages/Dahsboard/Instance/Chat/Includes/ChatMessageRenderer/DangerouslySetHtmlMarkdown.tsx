/* eslint-disable */
import { createElement, useEffect, useRef } from 'react';
import marked from 'marked';

const DangerouslySetHtmlMarkdown = ({
  html,
  dangerouslySetInnerHTML,
  allowRerender,
  ...rest
}: {
  html: string;
  dangerouslySetInnerHTML?: any;
  allowRerender: boolean;
  [key: string]: any;
}) => {
  const divRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (!html || !divRef.current) throw new Error("html prop can't be null");
    if (!isFirstRender.current) return;
    isFirstRender.current = Boolean(allowRerender);

    const slotHtml = document.createRange().createContextualFragment(html); // Create a 'tiny' document and parse the html string
    divRef.current.innerHTML = ''; // Clear the container
    divRef.current.style.display = 'none'; // Hide the container
    divRef.current.appendChild(slotHtml); // Append the new content
  }, [html, divRef, allowRerender]);

  return createElement('div', { ...rest, ref: divRef });
};

export default DangerouslySetHtmlMarkdown;
/* eslint-enable */
