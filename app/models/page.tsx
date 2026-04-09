import { getAIModels, getMetafieldValue } from '@/lib/cosmic';
import ModelCard from '@/components/ModelCard';
import Link from 'next/link';

export const revalidate = 60;

export const metadata = {
  title: 'AI Models — API Server',
  description: 'Browse all supported AI models including OpenAI and Anthropic providers.',
};

export default async function ModelsPage() {
  const models = await getAIModels();

  const openaiModels = models.filter(
    (m) => getMetafieldValue(m.metadata?.provider).toLowerCase() === 'openai'
  );
  const anthropicModels = models.filter(
    (m) => getMetafieldValue(m.metadata?.provider).toLowerCase() === 'anthropic'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
        <Link href="/" className="hover:text-text-secondary transition-colors">Home</Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-text-primary">Models</span>
      </nav>

      <div className="mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-3">🤖 AI Models</h1>
        <p className="text-lg text-text-secondary max-w-3xl">
          All supported AI models available through the proxy. Models are automatically routed to the correct provider based on their prefix.
        </p>
      </div>

      {models.length === 0 ? (
        <div className="glass-card rounded-xl p-12 text-center">
          <p className="text-text-muted text-lg">No models configured yet.</p>
        </div>
      ) : (
        <div className="space-y-12">
          {/* OpenAI Models */}
          {openaiModels.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-openai-green/10 border border-openai-green/30 flex items-center justify-center">
                  <span className="text-openai-green font-bold text-sm">AI</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-text-primary">OpenAI Models</h2>
                  <p className="text-sm text-text-muted">{openaiModels.length} model{openaiModels.length !== 1 ? 's' : ''} · Prefix: <code className="text-openai-green">gpt-*</code>, <code className="text-openai-green">o*</code></p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {openaiModels.map((model) => (
                  <ModelCard key={model.id} model={model} />
                ))}
              </div>
            </div>
          )}

          {/* Anthropic Models */}
          {anthropicModels.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-anthropic-purple/10 border border-anthropic-purple/30 flex items-center justify-center">
                  <span className="text-anthropic-purple font-bold text-sm">A</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-text-primary">Anthropic Models</h2>
                  <p className="text-sm text-text-muted">{anthropicModels.length} model{anthropicModels.length !== 1 ? 's' : ''} · Prefix: <code className="text-anthropic-purple">claude-*</code></p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {anthropicModels.map((model) => (
                  <ModelCard key={model.id} model={model} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}