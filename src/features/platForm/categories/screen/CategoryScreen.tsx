import { IconArrowLeft } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/shared/components/ui/PageBanner";
import type { Category } from "@/shared/types/category";
import { ROUTES } from "@/shared/utils/routes";
import SubcategoryList from "../components/SubcategoryList";

type Props = { category: Category };

export default function CategoryScreen({ category }: Props) {
  return (
    <main className="bg-page">
      <PageBanner
        title={category.name}
        subtitle="Choose a subcategory to browse products"
        parents={[{ label: "Categories", href: ROUTES.categories }]}
        icon={
          <Image
            src={category.image}
            alt=""
            width={48}
            height={48}
            className="size-12 rounded-lg object-cover"
          />
        }
      />

      <div className="container py-10">
        <Link
          href={ROUTES.categories}
          className="hover:text-primary-600 inline-flex items-center gap-2 font-medium transition-colors"
        >
          <IconArrowLeft size={20} />
          Back to Categories
        </Link>
        <SubcategoryList category={category} />
      </div>
    </main>
  );
}
