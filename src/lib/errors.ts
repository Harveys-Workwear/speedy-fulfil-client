type ErrorEntry = { readonly error: string; readonly code: number };

type ErrorMap = { readonly [key: string]: ErrorEntry };

type ErrorType<T extends ErrorMap> = keyof T & string;

function normalizeError(s: string): string {
  return s.toUpperCase().replace(/\s+/g, "_");
}

function createErrorLookup<T extends ErrorMap>(
  map: T,
): Partial<Record<string, ErrorType<T>>> {
  return Object.fromEntries(
    Object.entries(map).map(([key, val]) => [
      normalizeError((val as ErrorEntry).error),
      key,
    ]),
  ) as Partial<Record<string, ErrorType<T>>>;
}

function lookupError<T extends ErrorMap>(
  lookup: Partial<Record<string, ErrorType<T>>>,
  fallback: ErrorType<T>,
  errorString: string,
): ErrorType<T> {
  return lookup[normalizeError(errorString)] ?? fallback;
}

export { normalizeError, createErrorLookup, lookupError };
export type { ErrorEntry, ErrorMap, ErrorType };
