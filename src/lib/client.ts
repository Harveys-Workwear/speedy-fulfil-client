type Endpoint = { readonly path: string; readonly method: string };

function buildUrl(baseUrl: string, path: string): string {
  const base = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

async function parseJsonSafe(response: Response): Promise<unknown> {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

async function authenticatedRequest<T>(
  baseUrl: string,
  token: string,
  endpoint: Endpoint,
  body: Record<string, unknown> | undefined,
  validate: (data: unknown) => data is T,
  handleError: (data: unknown, status: number) => never,
): Promise<T> {
  const response = await fetch(buildUrl(baseUrl, endpoint.path), {
    method: endpoint.method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    handleError(data, response.status);
  }

  if (!validate(data)) {
    const preview =
      typeof data === "string"
        ? data.slice(0, 500)
        : JSON.stringify(data).slice(0, 500);
    throw new Error(
      `Invalid response from server (${response.status} ${response.statusText}): ${preview}...`,
    );
  }

  return data;
}

export { authenticatedRequest, buildUrl, parseJsonSafe };
export type { Endpoint };
