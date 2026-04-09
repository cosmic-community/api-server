import { getProxyConfiguration, getMetafieldValue } from '@/lib/cosmic';
import Link from 'next/link';

export const revalidate = 60;

export const metadata = {
  title: 'Configuration — API Server',
  description: 'View the current proxy configuration settings.',
};

export default async function ConfigurationPage() {
  const configurations = await getProxyConfiguration();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
        <Link href="/" className="hover:text-text-secondary transition-colors">Home</Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-text-primary">Configuration</span>
      </nav>

      <div className="mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-3">📡 Proxy Configuration</h1>
        <p className="text-lg text-text-secondary max-w-3xl">
          Current proxy server settings and configuration parameters. These settings are managed through Cosmic CMS.
        </p>
      </div>

      {configurations.length === 0 ? (
        <div className="glass-card rounded-xl p-12 text-center">
          <p className="text-text-muted text-lg">No configuration entries found. Add configuration in your Cosmic dashboard.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {configurations.map((config) => {
            const bodySizeLimit = getMetafieldValue(config.metadata?.body_size_limit);
            const keepaliveInterval = getMetafieldValue(config.metadata?.keepalive_interval_seconds);
            const apiDescription = getMetafieldValue(config.metadata?.api_description);

            return (
              <div key={config.id} className="glass-card rounded-xl overflow-hidden">
                <div className="p-6 border-b border-border-subtle bg-surface-elevated/50">
                  <h2 className="text-xl font-bold text-text-primary">{config.title}</h2>
                  <p className="text-sm text-text-muted mt-1">
                    Last updated: {new Date(config.modified_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div className="p-6">
                  {apiDescription && (
                    <div className="mb-6">
                      <p className="text-text-muted text-xs uppercase tracking-wider mb-2">Description</p>
                      <p className="text-text-secondary leading-relaxed">{apiDescription}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-surface-elevated rounded-lg p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-accent-blue/10 border border-accent-blue/30 flex items-center justify-center">
                          <svg className="w-5 h-5 text-accent-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-text-muted text-xs uppercase tracking-wider">Body Size Limit</p>
                          <p className="text-2xl font-bold text-text-primary">{bodySizeLimit || '50mb'}</p>
                        </div>
                      </div>
                      <p className="text-text-muted text-sm">Maximum request body size accepted by the proxy</p>
                    </div>

                    <div className="bg-surface-elevated rounded-lg p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center">
                          <svg className="w-5 h-5 text-accent-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-text-muted text-xs uppercase tracking-wider">Keepalive Interval</p>
                          <p className="text-2xl font-bold text-text-primary">{keepaliveInterval || '5'}s</p>
                        </div>
                      </div>
                      <p className="text-text-muted text-sm">Interval between keepalive comments in SSE streams</p>
                    </div>
                  </div>

                  {/* Technical Details */}
                  <div className="mt-6 bg-surface-elevated rounded-lg p-5">
                    <h3 className="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wider">Express Configuration</h3>
                    <div className="space-y-2 font-mono text-sm">
                      <div className="flex items-center gap-2 text-text-secondary">
                        <span className="text-text-muted">app.use(</span>
                        <span className="text-openai-green">express.json</span>
                        <span className="text-text-muted">(&#123; limit: &quot;</span>
                        <span className="text-accent-cyan">{bodySizeLimit || '50mb'}</span>
                        <span className="text-text-muted">&quot; &#125;));</span>
                      </div>
                      <div className="flex items-center gap-2 text-text-secondary">
                        <span className="text-text-muted">app.use(</span>
                        <span className="text-openai-green">express.urlencoded</span>
                        <span className="text-text-muted">(&#123; extended: true, limit: &quot;</span>
                        <span className="text-accent-cyan">{bodySizeLimit || '50mb'}</span>
                        <span className="text-text-muted">&quot; &#125;));</span>
                      </div>
                      <div className="flex items-center gap-2 text-text-secondary">
                        <span className="text-text-muted">app.use(</span>
                        <span className="text-method-post">&quot;/v1&quot;</span>
                        <span className="text-text-muted">, proxyRouter);</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}