import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Components } from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
}

const components: Components = {
  pre({ children }) {
    return (
      <pre>
        <div className="code-block-header">
          <span className="code-block-dot red"></span>
          <span className="code-block-dot yellow"></span>
          <span className="code-block-dot green"></span>
          <span className="code-block-title">terminal</span>
        </div>
        {children}
      </pre>
    );
  },
  code({ children, className }) {
    const isBlock = className || (typeof children === 'string' && children.includes('\n'));
    if (!isBlock) {
      return <code>{children}</code>;
    }
    return (
      <code className={className}>
        <span style={{ color: '#666', userSelect: 'none' }}>$ </span>
        {children}
        <span className="cursor-blink"></span>
      </code>
    );
  },
};

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
