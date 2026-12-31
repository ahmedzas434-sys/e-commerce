import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";
import type { Account } from "../schema/profileSchema";

type Props = { account?: Account };

/**
 * The bottom part of the Profile Information card: what the user can read but
 * not change. Gray blocks until it is loaded.
 */
export default function AccountInfoCard({ account }: Props) {
  return (
    <div className="bg-soft border-t border-gray-100 p-5 sm:p-8">
      <h3 className="text-navy mb-4 font-bold">Account Information</h3>
      <dl className="space-y-3 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted shrink-0">User ID</dt>
          <dd className="min-w-0 wrap-anywhere">
            {account?.id ?? <SkeletonText className="w-44" />}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted">Role</dt>
          <dd>
            {account ? (
              <span className="bg-primary-100 text-primary-700 rounded-lg px-3 py-1 font-medium capitalize">
                {account.role}
              </span>
            ) : (
              <Skeleton className="h-7 w-14" />
            )}
          </dd>
        </div>
      </dl>
    </div>
  );
}
