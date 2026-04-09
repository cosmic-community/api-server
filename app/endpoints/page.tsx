import { getAPIEndpoints } from '@/lib/cosmic';
import EndpointCard from '@/components/EndpointCard';
import Link from 'next/link';

export const revalidate = 60;

export const metadata = {
  title: 'API Endpoints — API Server',
  description: 'Browse all available API endpoints for the OpenAI & Anthropic proxy.',
};

export default async function EndpointsPage() {
  const endpoints = await getAPIEndpoints();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
        <Link href="/" className="hover:text-text-secondary transition-colors">Home</Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-text-primary">Endpoints</span>
      </nav>

      <div className="mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-3">📖 API Endpoints</h1>
        <p className="text-lg text-text-secondary max-w-3xl">
          Complete API reference for the proxy server. All endpoints support both OpenAI and Anthropic model formats with automatic routing and format conversion.
        </p>
      </div>

      {/* Authentication notice */}
      <div className="glass-card rounded-xl p-6 mb-8 border-l-4 border-method-put">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-method-put mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <div>
            <p className="font-semibold text-text-primary mb-1">Authentication Required</p>
            <p className="text-text-secondary text-sm">
              All endpoints require a Bearer token in the Authorization header:{' '}
              <code className="text-accent-cyan bg-accent-cyan/10 px-1.5 py-0.5 rounded font-mono text-xs">
                Authorization: Bearer $PROXY_API_KEY
              </code>
            </p>
          </div>
        </div>
      </div>

      {endpoints.length === 0 ? (
        <div className="glass-card rounded-xl p-12 text-center">
          <p className="text-text-muted text-lg">No endpoints configured yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {endpoints.map((endpoint) => (
            <EndpointCard key={endpoint.id} endpoint={endpoint} />
          ))}
        </div>
      )}
    </div>
  );
}