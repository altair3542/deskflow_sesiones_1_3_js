import { QueryClient } from "@tanstack/react-query";
import { isRetriableError, getRetryDelayMs } from "../shared/errors";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15_000,
      gcTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => isRetriableError(error) && failureCount < 2,
      retryDelay: (attemptIndex, error) => getRetryDelayMs(attemptIndex, error),
    },
    mutations: { retry: false },
  },
});
