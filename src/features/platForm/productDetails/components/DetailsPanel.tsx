import { IconCheck } from "@tabler/icons-react";
import { SkeletonText } from "@/shared/components/ui/Skeleton";
import type { Product } from "@/shared/types/product";
import ProductDescription from "./ProductDescription";

const keyFeatures = [
  "Premium Quality Product",
  "100% Authentic Guarantee",
  "Fast & Secure Packaging",
  "Quality Tested",
];

type Props = {
  /** Undefined while loading. Then its places are gray. */
  product?: Product;
};

export default function DetailsPanel({ product }: Props) {
  const rows = [
    { label: "Category", value: product?.category.name },
    {
      label: "Subcategory",
      value: product?.subcategory.map(({ name }) => name).join(", "),
    },
    { label: "Brand", value: product?.brand.name },
    { label: "Items Sold", value: product && `${product.sold} sold` },
  ];

  return (
    <>
      <h2 className="text-navy mb-3 text-lg font-semibold">
        About this Product
      </h2>
      <ProductDescription text={product?.description} />

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="bg-soft rounded-lg p-4">
          <h3 className="text-navy mb-3 font-medium">Product Information</h3>
          <dl className="space-y-2 text-sm">
            {rows.map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-muted">{label}</dt>
                <dd className="text-navy text-right font-medium">
                  {value ?? <SkeletonText className="w-24" />}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="bg-soft rounded-lg p-4">
          <h3 className="text-navy mb-3 font-medium">Key Features</h3>
          <ul className="space-y-2 text-sm">
            {keyFeatures.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <IconCheck size={18} className="text-primary-600 shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
