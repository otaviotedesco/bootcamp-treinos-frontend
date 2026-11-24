export const customFetch = async <T = Response>(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<T> => {
  const url = new URL(input.toString(), process.env.NEXT_PUBLIC_API_URL);
  const response = await fetch(url, {
    ...init,
    credentials: "include",
  });
  return response as unknown as T;
};
