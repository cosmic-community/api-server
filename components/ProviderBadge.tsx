interface ProviderBadgeProps {
  provider: string;
}

export default function ProviderBadge({ provider }: ProviderBadgeProps) {
  const isOpenAI = provider.toLowerCase() === 'openai';
  const isAnthropic = provider.toLowerCase() === 'anthropic';

  if (isOpenAI) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-openai-green/10 text-openai-green border border-openai-green/20">
        <span className="w-1.5 h-1.5 rounded-full bg-openai-green" />
        OpenAI
      </span>
    );
  }

  if (isAnthropic) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-anthropic-purple/10 text-anthropic-purple border border-anthropic-purple/20">
        <span className="w-1.5 h-1.5 rounded-full bg-anthropic-purple" />
        Anthropic
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-text-muted/10 text-text-muted border border-text-muted/20">
      <span className="w-1.5 h-1.5 rounded-full bg-text-muted" />
      {provider || 'Unknown'}
    </span>
  );
}