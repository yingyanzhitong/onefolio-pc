import {apiBase} from './server';

export class SelectionRequestError extends Error {
  constructor(message: string, public code: string) {super(message);}
}
export async function customerSelectionRequest<T>(key: string, suffix: string, access: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${apiBase}/v1/public/selections/${encodeURIComponent(key)}${suffix}`, {
    method: body === undefined ? 'GET' : 'POST', credentials: 'omit', signal,
    headers: {...(access ? {'x-selection-access': access} : {}), ...(body === undefined ? {} : {'content-type': 'application/json'})},
    ...(body === undefined ? {} : {body: JSON.stringify(body)}),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) throw new SelectionRequestError(result?.error?.message || '选片服务暂不可用，请重试', result?.error?.code || 'SELECTION_UNAVAILABLE');
  return result;
}
