import { useQuery } from "@tanstack/react-query";
import { getAddressesAction } from "@/shared/services/addressActions";
import { useAppSelector } from "@/shared/store/hooks";
import { queryKeys } from "@/shared/utils/queryKeys";
import { unwrapAction } from "@/shared/utils/unwrapAction";

export function useAddresses() {
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);

  return useQuery({
    queryKey: queryKeys.addresses,
    queryFn: () => unwrapAction(getAddressesAction()),
    enabled: isSignedIn,
  });
}
