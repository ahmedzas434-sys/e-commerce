import { IconEyeFilled, IconEyeOff } from "@tabler/icons-react";
import { useState, type ComponentProps } from "react";
import Input from "@/shared/components/ui/Input";

/** An Input with an eye button that shows or hides the password. */
export default function PasswordInput(props: ComponentProps<typeof Input>) {
  const [isShown, setIsShown] = useState(false);
  const Icon = isShown ? IconEyeOff : IconEyeFilled;

  return (
    <Input
      {...props}
      type={isShown ? "text" : "password"}
      endButton={
        <button
          type="button"
          aria-label={`${isShown ? "Hide" : "Show"} ${props.label.toLowerCase()}`}
          onClick={() => setIsShown(!isShown)}
          className="text-gray-400 transition-colors hover:text-gray-600"
        >
          <Icon size={20} />
        </button>
      }
    />
  );
}
