import { createBucketClient } from '@cosmicjs/sdk';
import type { ProxyConfiguration, AIModel, APIEndpoint } from '@/types';
import { hasStatus } from '@/types';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
});

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

export async function getProxyConfiguration(): Promise<ProxyConfiguration[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'proxy-configuration' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at', 'type'])
      .depth(1);
    return response.objects as ProxyConfiguration[];
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch proxy configuration');
  }
}

export async function getProxyConfigurationBySlug(slug: string): Promise<ProxyConfiguration | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'proxy-configuration',
      slug,
    }).props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at', 'type']).depth(1);
    return response.object as ProxyConfiguration;
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch proxy configuration');
  }
}

export async function getAIModels(): Promise<AIModel[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'ai-models' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at', 'type'])
      .depth(1);
    return response.objects as AIModel[];
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch AI models');
  }
}

export async function getAIModelBySlug(slug: string): Promise<AIModel | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'ai-models',
      slug,
    }).props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at', 'type']).depth(1);
    return response.object as AIModel;
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch AI model');
  }
}

export async function getAPIEndpoints(): Promise<APIEndpoint[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'api-endpoints' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at', 'type'])
      .depth(1);
    return response.objects as APIEndpoint[];
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch API endpoints');
  }
}

export async function getAPIEndpointBySlug(slug: string): Promise<APIEndpoint | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'api-endpoints',
      slug,
    }).props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at', 'type']).depth(1);
    return response.object as APIEndpoint;
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch API endpoint');
  }
}