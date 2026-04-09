import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface-elevated/50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center">
                <span className="text-white text-sm font-bold">⚡</span>
              </div>
              <span className="text-lg font-bold text-text-primary">API Server</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed">
              OpenAI & Anthropic dual-compatible proxy API with full tool call support and streaming capabilities.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/models" className="text-text-muted hover:text-text-primary transition-colors text-sm">
                  AI Models
                </Link>
              </li>
              <li>
                <Link href="/endpoints" className="text-text-muted hover:text-text-primary transition-colors text-sm">
                  API Endpoints
                </Link>
              </li>
              <li>
                <Link href="/configuration" className="text-text-muted hover:text-text-primary transition-colors text-sm">
                  Configuration
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://platform.openai.com/docs" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-openai-green transition-colors text-sm">
                  OpenAI Docs
                </a>
              </li>
              <li>
                <a href="https://docs.anthropic.com" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-anthropic-purple transition-colors text-sm">
                  Anthropic Docs
                </a>
              </li>
              <li>
                <a href="https://www.cosmicjs.com/docs" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent-blue transition-colors text-sm">
                  Cosmic Docs
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border-subtle text-center">
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} API Server. Powered by{' '}
            <a href="https://www.cosmicjs.com" target="_blank" rel="noopener noreferrer" className="text-accent-blue hover:underline">
              Cosmic
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}