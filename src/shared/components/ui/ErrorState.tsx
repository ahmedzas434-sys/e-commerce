import { IconAlertTriangle } from "@tabler/icons-react";
import Button from "./Button";

type Props = {
  message: string;
  onRetry: () => void;
  isRetrying: boolean;
};

/** Shown instead of a list that could not load. */
export default function ErrorState({ message, onRetry, isRetrying }: Props) {
  return (
    <div role="alert" className="flex flex-col items-center py-12 text-center">
      <IconAlertTriangle size={40} className="text-sale" />
      <p className="mt-3 mb-6">{message}</p>
      <Button
        onClick={onRetry}
        isLoading={isRetrying}
        loadingText="Retrying..."
      >
        Try again
      </Button>
    </div>
  );
}
