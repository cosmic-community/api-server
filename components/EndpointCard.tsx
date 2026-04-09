import Link from 'next/link';
import { getMetafieldValue } from '@/lib/cosmic';
import type { APIEndpoint } from '@/types';

interface EndpointCardProps {
  endpoint: APIEndpoint;
}

function getMethodStyles(method: string): { bg: string; text: string; border: string } {
  const m = method.toUpperCase();
  if (m === 'GET') return { bg: 'bg-method-get/10', text: 'text-method-get', border: 'border-method-get/30' };
  if (m === 'POST') return { bg: 'bg-method-post/10', text: 'text-method-post', border: 'border-method-post/30' };
  if (m === 'PUT') return { bg: 'bg-method-put/10', text: 'text-method-put', border: 'border-method-put/30' };
  if (m === 'DELETE') return { bg: 'bg-method-delete/10', text: 'text-method-delete', border: 'border-method-delete/30' };
  return { bg: 'bg-text-muted/10', text: 'text-text-muted', border: 'border-text-muted/30' };
}

export default function EndpointCard({ endpoint }: EndpointCardProps) {
  const method = getMetafieldValue(endpoint.metadata?.method).toUpperCase() || 'GET';
  const path = getMetafieldValue(endpoint.metadata?.path);
  const description = getMetafieldValue(endpoint.metadata?.description);
  const supportsStreaming = endpoint.metadata?.supports_streaming;
  const isStreaming = supportsStreaming === true || supportsStreaming === 'true' || supportsStreaming === 'True';
  const compatibleFormats = getMetafieldValue(endpoint.metadata?.compatible_formats);
  const methodStyles = getMethodStyles(method);

  return (
    <Link
      href={`/endpoints/${endpoint.slug}`}
      className="glass-card rounded-xl p-5 transition-all duration-200 group block hover:shadow-lg hover:shadow-accent-blue/5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        {/* Method + Path */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-md border font-mono text-xs font-bold flex-shrink-0 ${methodStyles.bg} ${methodStyles.text} ${methodStyles.border}`}>
            {method}
          </span>
          <code className="text-sm font-mono text-accent-cyan truncate">
            {path || '/v1/...'}
          </code>
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {isStreaming && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Stream
            </span>
          )}
          {compatibleFormats && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-[10px] font-medium bg-anthropic-purple/10 text-anthropic-purple border border-anthropic-purple/30">
              {compatibleFormats}
            </span>
          )}
          <svg className="w-4 h-4 text-text-muted group-hover:text-text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* Title + Description */}
      <div className="mt-3">
        <h3 className="text-sm font-semibold text-text-primary group-hover:text-accent-blue transition-colors mb-1">
          {endpoint.title}
        </h3>
        {description && (
          <p className="text-text-muted text-xs leading-relaxed line-clamp-2">{description}</p>
        )}
      </div>
    </Link>
  );
}