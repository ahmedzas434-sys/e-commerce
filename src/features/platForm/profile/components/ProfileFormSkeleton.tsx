import Skeleton from "@/shared/components/ui/Skeleton";

/** Same size as ProfileForm, so the page does not jump. */
export default function ProfileFormSkeleton() {
  return (
    <div className="space-y-5">
      <p role="status" className="sr-only">
        Loading your details...
      </p>
      <Skeleton className="h-19.5" />
      <Skeleton className="h-19.5" />
      <Skeleton className="h-19.5" />
      <Skeleton className="mt-9 h-12 w-44" />
    </div>
  );
}
