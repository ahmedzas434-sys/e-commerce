import { IconPhotoOff } from "@tabler/icons-react";
import Image from "next/image";

type Props = {
  /** Undefined when the product was deleted from the store. */
  src?: string;
};

/** A small picture. The name of the product is always next to it as text. */
export default function OrderImage({ src }: Props) {
  return (
    <div className="flex size-14 shrink-0 items-center justify-center rounded-lg border border-gray-100 bg-white">
      {src ? (
        <Image
          src={src}
          alt=""
          width={56}
          height={56}
          className="size-full object-contain p-1"
        />
      ) : (
        <IconPhotoOff size={24} aria-hidden className="text-gray-400" />
      )}
    </div>
  );
}
