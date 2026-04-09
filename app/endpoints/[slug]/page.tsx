// app/endpoints/[slug]/page.tsx
import { getAPIEndpointBySlug, getAPIEndpoints, getMetafieldValue } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import CodeBlock from '@/components/CodeBlock';

export const revalidate = 60;

export async function generateStaticParams() {
  const endpoints = await getAPIEndpoints();
  return endpoints.map((endpoint) => ({
    slug: endpoint.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const endpoint = await getAPIEndpointBySlug(slug);
  if (!endpoint) return { title: 'Endpoint Not Found' };
  return {
    title: `${endpoint.title} — API Endpoints — API Server`,
    description: getMetafieldValue(endpoint.metadata?.description) || `Details for ${endpoint.title} endpoint`,
  };
}

function getMethodColor(method: string): string {
  const m = method.toUpperCase();
  if (m === 'GET') return 'bg-method-get/10 text-method-get border-method-get/30';
  if (m === 'POST') return 'bg-method-post/10 text-method-post border-method-post/30';
  if (m === 'PUT') return 'bg-method-put/10 text-method-put border-method-put/30';
  if (m === 'DELETE') return 'bg-method-delete/10 text-method-delete border-method-delete/30';
  return 'bg-text-muted/10 text-text-muted border-text-muted/30';
}

export default async function EndpointDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const endpoint = await getAPIEndpointBySlug(slug);

  if (!endpoint) {
    notFound();
  }

  const method = getMetafieldValue(endpoint.metadata?.method).toUpperCase() || 'GET';
  const path = getMetafieldValue(endpoint.metadata?.path);
  const description = getMetafieldValue(endpoint.metadata?.description);
  const supportsStreaming = endpoint.metadata?.supports_streaming;
  const isStreaming = supportsStreaming === true || supportsStreaming === 'true' || supportsStreaming === 'True';
  const compatibleFormats = getMetafieldValue(endpoint.metadata?.compatible_formats);

  const curlExample = method === 'GET'
    ? `curl -X GET https://your-proxy.example.com${path || '/v1/models'} \\
  -H "Authorization: Bearer $PROXY_API_KEY"`
    : `curl -X ${method} https://your-proxy.example.com${path || '/v1/chat/completions'} \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $PROXY_API_KEY" \\
  -d '{
    "model": "gpt-5-mini",
    "messages": [
      {"role": "user", "content": "Hello!"}
    ]${isStreaming ? ',\n    "stream": true' : ''}
  }'`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
        <Link href="/" className="hover:text-text-secondary transition-colors">Home</Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <Link href="/endpoints" className="hover:text-text-secondary transition-colors">Endpoints</Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-text-primary">{endpoint.title}</span>
      </nav>

      {/* Header */}
      <div className="glass-card glow-blue rounded-xl p-8 mb-8">
        <div className="flex items-center gap-4 mb-6">
          <span className={`inline-flex items-center px-3 py-1.5 rounded-lg border font-mono text-sm font-bold ${getMethodColor(method)}`}>
            {method}
          </span>
          <code className="text-lg font-mono text-accent-cyan">{path || '/v1/...'}</code>
        </div>

        <h1 className="text-3xl font-bold text-text-primary mb-4">{endpoint.title}</h1>

        {description && (
          <p className="text-text-secondary text-lg leading-relaxed mb-6">{description}</p>
        )}

        <div className="flex flex-wrap gap-3">
          {isStreaming && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Supports Streaming
            </span>
          )}
          {compatibleFormats && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-anthropic-purple/10 text-anthropic-purple border border-anthropic-purple/30">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              {compatibleFormats}
            </span>
          )}
        </div>
      </div>

      {/* Features */}
      {isStreaming && (
        <div className="glass-card rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold text-text-primary mb-4">Streaming Support</h2>
          <div className="space-y-3 text-text-secondary text-sm">
            <p>When <code className="text-accent-cyan bg-accent-cyan/10 px-1.5 py-0.5 rounded font-mono">stream: true</code>, the endpoint returns Server-Sent Events (SSE):</p>
            <ul className="list-disc list-inside space-y-1.5 ml-2">
              <li>Content-Type: <code className="text-accent-cyan font-mono text-xs">text/event-stream</code></li>
              <li>Keepalive comments sent every 5 seconds</li>
              <li>OpenAI streams are passed through directly</li>
              <li>Anthropic streams are converted to OpenAI chunk format</li>
              <li>Tool call deltas are properly converted between formats</li>
            </ul>
          </div>
        </div>
      )}

      {/* Example */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-text-primary mb-4">Example Request</h2>
        <CodeBlock code={curlExample} />
      </div>

      {/* Back Link */}
      <div className="mt-12">
        <Link
          href="/endpoints"
          className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to all endpoints
        </Link>
      </div>
    </div>
  );
}