import { useQuery } from "@tanstack/react-query";
import { useAppSelector } from "@/shared/store/hooks";
import { queryKeys } from "@/shared/utils/queryKeys";
import { unwrapAction } from "@/shared/utils/unwrapAction";
import { getAccountAction } from "../services/profileActions";

/** Everything Settings shows. The login answer has no phone, id or role. */
export function useAccount() {
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);

  return useQuery({
    queryKey: queryKeys.account,
    queryFn: () => unwrapAction(getAccountAction()),
    enabled: isSignedIn,
  });
}
