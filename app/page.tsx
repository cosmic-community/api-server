import Link from 'next/link';
import { getProxyConfiguration, getAIModels, getAPIEndpoints, getMetafieldValue } from '@/lib/cosmic';
import ModelCard from '@/components/ModelCard';
import EndpointCard from '@/components/EndpointCard';

export const revalidate = 60;

export default async function HomePage() {
  const [configurations, models, endpoints] = await Promise.all([
    getProxyConfiguration(),
    getAIModels(),
    getAPIEndpoints(),
  ]);

  const config = configurations[0];

  const openaiModels = models.filter(
    (m) => getMetafieldValue(m.metadata?.provider).toLowerCase() === 'openai'
  );
  const anthropicModels = models.filter(
    (m) => getMetafieldValue(m.metadata?.provider).toLowerCase() === 'anthropic'
  );

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surface" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-card border border-border-subtle text-sm text-text-secondary mb-8">
            <span className="inline-block w-2 h-2 rounded-full bg-method-get animate-pulse-slow" />
            Proxy Active
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
            <span className="text-text-primary">API</span>
            <span className="bg-gradient-to-r from-accent-blue via-accent-cyan to-openai-green bg-clip-text text-transparent"> Server</span>
          </h1>
          <p className="text-xl sm:text-2xl text-text-secondary max-w-3xl mx-auto mb-4 leading-relaxed">
            OpenAI & Anthropic Dual-Compatible Proxy API
          </p>
          {config && (
            <p className="text-base text-text-muted max-w-2xl mx-auto mb-10">
              {getMetafieldValue(config.metadata?.api_description)}
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/models"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent-blue text-white font-semibold hover:bg-blue-600 transition-colors duration-200 shadow-lg shadow-accent-blue/20"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Browse Models
            </Link>
            <Link
              href="/endpoints"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-card border border-border-subtle text-text-primary font-semibold hover:bg-surface-hover hover:border-border-bright transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              API Reference
            </Link>
            <Link
              href="/configuration"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-card border border-border-subtle text-text-primary font-semibold hover:bg-surface-hover hover:border-border-bright transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Configuration
            </Link>
          </div>
        </div>
      </section>

      {/* Configuration Quick Stats */}
      {config && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass-card rounded-xl p-6 text-center">
              <p className="text-text-muted text-sm mb-1">Body Size Limit</p>
              <p className="text-2xl font-bold text-accent-cyan">
                {getMetafieldValue(config.metadata?.body_size_limit) || '50mb'}
              </p>
            </div>
            <div className="glass-card rounded-xl p-6 text-center">
              <p className="text-text-muted text-sm mb-1">Keepalive Interval</p>
              <p className="text-2xl font-bold text-accent-cyan">
                {getMetafieldValue(config.metadata?.keepalive_interval_seconds) || '5'}s
              </p>
            </div>
            <div className="glass-card rounded-xl p-6 text-center">
              <p className="text-text-muted text-sm mb-1">Total Models</p>
              <p className="text-2xl font-bold text-accent-cyan">{models.length}</p>
            </div>
          </div>
        </section>
      )}

      {/* Provider Routing */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-primary mb-3">Provider Routing</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            The proxy automatically routes requests to the correct provider based on model prefix
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card glow-blue rounded-xl p-6 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent-blue/10 border border-accent-blue/30 mb-4">
              <svg className="w-7 h-7 text-accent-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">Incoming Request</h3>
            <p className="text-text-muted text-sm">POST /v1/chat/completions with model parameter</p>
          </div>
          <div className="glass-card rounded-xl p-6 text-center border-accent-blue/30">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 mb-4">
              <svg className="w-7 h-7 text-accent-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">Prefix Router</h3>
            <div className="space-y-2 text-sm">
              <p className="text-text-secondary">
                <code className="text-openai-green bg-openai-green/10 px-2 py-0.5 rounded font-mono">gpt-*</code>
                {' '}<code className="text-openai-green bg-openai-green/10 px-2 py-0.5 rounded font-mono">o*</code>
                {' → OpenAI'}
              </p>
              <p className="text-text-secondary">
                <code className="text-anthropic-purple bg-anthropic-purple/10 px-2 py-0.5 rounded font-mono">claude-*</code>
                {' → Anthropic'}
              </p>
            </div>
          </div>
          <div className="glass-card rounded-xl p-6 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-method-get/10 border border-method-get/30 mb-4">
              <svg className="w-7 h-7 text-method-get" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">Unified Response</h3>
            <p className="text-text-muted text-sm">Consistent OpenAI-format response with full tool call support</p>
          </div>
        </div>
      </section>

      {/* AI Models Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-text-primary mb-2">Supported Models</h2>
            <p className="text-text-secondary">
              {openaiModels.length} OpenAI · {anthropicModels.length} Anthropic
            </p>
          </div>
          <Link
            href="/models"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-card border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-bright transition-colors text-sm"
          >
            View All
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        {models.length === 0 ? (
          <div className="glass-card rounded-xl p-12 text-center">
            <p className="text-text-muted text-lg">No models configured yet. Add models in your Cosmic dashboard.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {models.map((model) => (
              <ModelCard key={model.id} model={model} />
            ))}
          </div>
        )}
      </section>

      {/* API Endpoints Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-text-primary mb-2">API Endpoints</h2>
            <p className="text-text-secondary">{endpoints.length} endpoints available</p>
          </div>
          <Link
            href="/endpoints"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-card border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-bright transition-colors text-sm"
          >
            View All
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        {endpoints.length === 0 ? (
          <div className="glass-card rounded-xl p-12 text-center">
            <p className="text-text-muted text-lg">No endpoints configured yet. Add endpoints in your Cosmic dashboard.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {endpoints.map((endpoint) => (
              <EndpointCard key={endpoint.id} endpoint={endpoint} />
            ))}
          </div>
        )}
      </section>

      {/* Quick Start */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-text-primary mb-3">Quick Start</h2>
          <p className="text-text-secondary">Get started with a simple curl request</p>
        </div>
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 bg-surface-elevated border-b border-border-subtle">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-4 text-sm text-text-muted font-mono">terminal</span>
          </div>
          <pre className="p-6 text-sm font-mono overflow-x-auto text-text-secondary leading-relaxed">
            <code>{`curl -X POST https://your-proxy.example.com/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer \$PROXY_API_KEY" \\
  -d '{
    "model": "gpt-5-mini",
    "messages": [
      {"role": "user", "content": "Hello, world!"}
    ],
    "stream": false
  }'`}</code>
          </pre>
        </div>
      </section>
    </div>
  );
}