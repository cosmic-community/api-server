// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Proxy Configuration
export interface ProxyConfiguration extends CosmicObject {
  type: 'proxy-configuration';
  metadata: {
    body_size_limit?: string;
    keepalive_interval_seconds?: string;
    api_description?: string;
  };
}

// AI Model
export interface AIModel extends CosmicObject {
  type: 'ai-models';
  metadata: {
    model_id?: string;
    provider?: string;
    model_prefix?: string;
    description?: string;
    active?: boolean | string;
  };
}

// API Endpoint
export interface APIEndpoint extends CosmicObject {
  type: 'api-endpoints';
  metadata: {
    method?: string;
    path?: string;
    description?: string;
    supports_streaming?: boolean | string;
    compatible_formats?: string;
  };
}

// Provider type for grouping models
export type Provider = 'OpenAI' | 'Anthropic';

// Helper type guard
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}