import { IconRotate, IconTruckFilled } from "@tabler/icons-react";
import Link from "next/link";
import { ROUTES } from "@/shared/utils/routes";
import { STORE } from "@/shared/utils/storeInfo";

const title = "text-navy mb-2 flex items-center gap-2 font-semibold";

export default function ShippingPanel() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="bg-soft rounded-lg p-4">
        <h2 className={title}>
          <IconTruckFilled size={20} className="text-primary-600" />
          Shipping
        </h2>
        <p className="text-sm">Free shipping: {STORE.freeShipping}.</p>
      </div>
      <div className="bg-soft rounded-lg p-4">
        <h2 className={title}>
          <IconRotate size={20} className="text-primary-600 rotate-180" />
          Returns
        </h2>
        <p className="text-sm">
          {STORE.returns}. To return a product,{" "}
          <Link
            href={ROUTES.contact}
            className="text-primary-600 font-medium underline"
          >
            contact us
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
