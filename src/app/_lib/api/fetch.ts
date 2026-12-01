const getServerCookieHeader = async (): Promise<string | undefined> => {
  if (typeof window !== "undefined") {
    return undefined;
  }

  const { cookies } = await import("next/headers");
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  return cookieHeader.length > 0 ? cookieHeader : undefined;
};

const parseResponseBody = async (response: Response): Promise<unknown> => {
  const body = await response.text();

  if (!body) {
    return null;
  }

  try {
    return JSON.parse(body);
  } catch {
    return body;
  }
};

export const customFetch = async <T>(
  input: string,
  init?: RequestInit,
): Promise<T> => {
  const url = new URL(input, process.env.NEXT_PUBLIC_API_URL);
  const requestHeaders = new Headers(init?.headers);
  const cookieHeader = await getServerCookieHeader();

  if (cookieHeader) {
    requestHeaders.set("cookie", cookieHeader);
  }

  const response = await fetch(url, {
    ...init,
    headers: requestHeaders,
    credentials: "include",
    cache: "no-store",
  });

  const data = await parseResponseBody(response);

  return { data, status: response.status, headers: response.headers } as T;
};
