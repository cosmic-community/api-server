import Link from 'next/link';
import { getMetafieldValue } from '@/lib/cosmic';
import type { AIModel } from '@/types';
import ProviderBadge from '@/components/ProviderBadge';

interface ModelCardProps {
  model: AIModel;
}

export default function ModelCard({ model }: ModelCardProps) {
  const provider = getMetafieldValue(model.metadata?.provider);
  const modelId = getMetafieldValue(model.metadata?.model_id);
  const description = getMetafieldValue(model.metadata?.description);
  const active = model.metadata?.active;
  const isActive = active === true || active === 'true' || active === 'True';
  const isOpenAI = provider.toLowerCase() === 'openai';

  return (
    <Link
      href={`/models/${model.slug}`}
      className={`glass-card rounded-xl p-5 transition-all duration-200 group block ${
        isOpenAI ? 'hover:shadow-openai-green/5 hover:shadow-lg' : 'hover:shadow-anthropic-purple/5 hover:shadow-lg'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${
          isOpenAI
            ? 'bg-openai-green/10 border border-openai-green/30 text-openai-green'
            : 'bg-anthropic-purple/10 border border-anthropic-purple/30 text-anthropic-purple'
        }`}>
          {isOpenAI ? 'AI' : 'A'}
        </div>
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${
          isActive
            ? 'bg-method-get/10 text-method-get'
            : 'bg-red-500/10 text-red-400'
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-method-get' : 'bg-red-400'}`} />
          {isActive ? 'Active' : 'Inactive'}
        </span>
      </div>

      <h3 className="text-base font-semibold text-text-primary group-hover:text-accent-blue transition-colors mb-1">
        {model.title}
      </h3>

      {modelId && (
        <code className="text-xs font-mono text-accent-cyan bg-accent-cyan/5 px-1.5 py-0.5 rounded inline-block mb-2">
          {modelId}
        </code>
      )}

      {description && (
        <p className="text-text-muted text-xs leading-relaxed line-clamp-2 mb-3">
          {description}
        </p>
      )}

      <ProviderBadge provider={provider} />
    </Link>
  );
}