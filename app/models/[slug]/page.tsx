// app/models/[slug]/page.tsx
import { getAIModelBySlug, getAIModels, getMetafieldValue } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProviderBadge from '@/components/ProviderBadge';
import CodeBlock from '@/components/CodeBlock';

export const revalidate = 60;

export async function generateStaticParams() {
  const models = await getAIModels();
  return models.map((model) => ({
    slug: model.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const model = await getAIModelBySlug(slug);
  if (!model) return { title: 'Model Not Found' };
  return {
    title: `${model.title} — AI Models — API Server`,
    description: getMetafieldValue(model.metadata?.description) || `Details for ${model.title} AI model`,
  };
}

export default async function ModelDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const model = await getAIModelBySlug(slug);

  if (!model) {
    notFound();
  }

  const provider = getMetafieldValue(model.metadata?.provider);
  const modelId = getMetafieldValue(model.metadata?.model_id);
  const prefix = getMetafieldValue(model.metadata?.model_prefix);
  const description = getMetafieldValue(model.metadata?.description);
  const active = model.metadata?.active;
  const isActive = active === true || active === 'true' || active === 'True';
  const isOpenAI = provider.toLowerCase() === 'openai';

  const exampleCode = `curl -X POST https://your-proxy.example.com/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $PROXY_API_KEY" \\
  -d '{
    "model": "${modelId || model.slug}",
    "messages": [
      {"role": "user", "content": "Hello!"}
    ],
    "stream": false
  }'`;

  const streamingCode = `curl -X POST https://your-proxy.example.com/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $PROXY_API_KEY" \\
  -d '{
    "model": "${modelId || model.slug}",
    "messages": [
      {"role": "user", "content": "Write a short poem"}
    ],
    "stream": true
  }'`;

  const toolCallCode = `curl -X POST https://your-proxy.example.com/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $PROXY_API_KEY" \\
  -d '{
    "model": "${modelId || model.slug}",
    "messages": [
      {"role": "user", "content": "What is the weather in SF?"}
    ],
    "tools": [{
      "type": "function",
      "function": {
        "name": "get_weather",
        "description": "Get current weather",
        "parameters": {
          "type": "object",
          "properties": {
            "location": {"type": "string"}
          },
          "required": ["location"]
        }
      }
    }]
  }'`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
        <Link href="/" className="hover:text-text-secondary transition-colors">Home</Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <Link href="/models" className="hover:text-text-secondary transition-colors">Models</Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-text-primary">{model.title}</span>
      </nav>

      {/* Header */}
      <div className={`glass-card rounded-xl p-8 mb-8 ${isOpenAI ? 'glow-green' : 'glow-purple'}`}>
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold ${
              isOpenAI
                ? 'bg-openai-green/10 border border-openai-green/30 text-openai-green'
                : 'bg-anthropic-purple/10 border border-anthropic-purple/30 text-anthropic-purple'
            }`}>
              {isOpenAI ? 'AI' : 'A'}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-text-primary">{model.title}</h1>
              <ProviderBadge provider={provider} />
            </div>
          </div>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
            isActive
              ? 'bg-method-get/10 text-method-get border border-method-get/30'
              : 'bg-red-500/10 text-red-400 border border-red-500/30'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-method-get' : 'bg-red-400'}`} />
            {isActive ? 'Active' : 'Inactive'}
          </span>
        </div>

        {description && (
          <p className="text-text-secondary text-lg leading-relaxed mb-6">{description}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface-elevated/50 rounded-lg p-4">
            <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Model ID</p>
            <code className="text-accent-cyan font-mono text-sm">{modelId || 'N/A'}</code>
          </div>
          <div className="bg-surface-elevated/50 rounded-lg p-4">
            <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Provider</p>
            <p className={`font-semibold text-sm ${isOpenAI ? 'text-openai-green' : 'text-anthropic-purple'}`}>
              {provider || 'Unknown'}
            </p>
          </div>
          <div className="bg-surface-elevated/50 rounded-lg p-4">
            <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Prefix</p>
            <code className="text-accent-cyan font-mono text-sm">{prefix || 'N/A'}</code>
          </div>
        </div>
      </div>

      {/* Usage Examples */}
      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-bold text-text-primary mb-4">Basic Request</h2>
          <CodeBlock code={exampleCode} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-text-primary mb-4">Streaming Request</h2>
          <CodeBlock code={streamingCode} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-text-primary mb-4">Tool Call Request</h2>
          <CodeBlock code={toolCallCode} />
        </div>
      </div>

      {/* Back Link */}
      <div className="mt-12">
        <Link
          href="/models"
          className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to all models
        </Link>
      </div>
    </div>
  );
}