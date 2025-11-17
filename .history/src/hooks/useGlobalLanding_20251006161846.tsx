import { useIsFetching } from "@tanstack/react-query";

export function useGlobalLanding() {
  const isFetching = useIsFetching();
  return isFetching > 0;
}
