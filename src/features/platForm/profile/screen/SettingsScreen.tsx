"use client";

import { IconLockFilled, IconUserFilled } from "@tabler/icons-react";
import ErrorState from "@/shared/components/ui/ErrorState";
import AccountInfoCard from "../components/AccountInfoCard";
import ChangePasswordForm from "../components/ChangePasswordForm";
import ProfileForm from "../components/ProfileForm";
import ProfileFormSkeleton from "../components/ProfileFormSkeleton";
import ProfileHeading from "../components/ProfileHeading";
import SettingsCard from "../components/SettingsCard";
import { useAccount } from "../hooks/useAccount";

export default function SettingsScreen() {
  const { data: account, ...query } = useAccount();
  const hasFailed = query.isError && !account;

  return (
    <div className="space-y-6">
      <ProfileHeading
        title="Account Settings"
        subtitle="Update your profile information and change your password"
      />

      <SettingsCard
        icon={<IconUserFilled size={28} />}
        color="green"
        title="Profile Information"
        subtitle="Update your personal details"
        footer={!hasFailed && <AccountInfoCard account={account} />}
      >
        {query.isPending && <ProfileFormSkeleton />}
        {hasFailed && (
          <ErrorState
            message={query.error.message}
            onRetry={() => query.refetch()}
            isRetrying={query.isFetching}
          />
        )}
        {account && (
          <ProfileForm
            profile={{
              name: account.name,
              email: account.email,
              phone: account.phone,
            }}
          />
        )}
      </SettingsCard>

      <SettingsCard
        icon={<IconLockFilled size={28} />}
        color="orange"
        title="Change Password"
        subtitle="Update your account password"
      >
        <ChangePasswordForm />
      </SettingsCard>
    </div>
  );
}
