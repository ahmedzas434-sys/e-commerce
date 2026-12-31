import { IconArrowLeft } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/shared/components/ui/PageBanner";
import Skeleton from "@/shared/components/ui/Skeleton";
import type { Category } from "@/shared/types/category";
import { ROUTES } from "@/shared/utils/routes";
import SubcategoryList, {
  SubcategoryListSkeleton,
} from "../components/SubcategoryList";

type Props = {
  /** Undefined while page.tsx is reading it. Then its places are gray. */
  category?: Category;
};

export default function CategoryScreen({ category }: Props) {
  return (
    <main className="bg-page">
      <PageBanner
        height="tall"
        title={category?.name}
        subtitle="Choose a subcategory to browse products"
        parents={[{ label: "Categories", href: ROUTES.categories }]}
        icon={
          category ? (
            <Image
              src={category.image}
              alt=""
              width={48}
              height={48}
              className="size-12 rounded-lg object-cover"
            />
          ) : (
            <Skeleton className="size-12" />
          )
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
        {category ? (
          <SubcategoryList category={category} />
        ) : (
          <SubcategoryListSkeleton />
        )}
      </div>
    </main>
  );
}
