"use client";

import { IconPackage } from "@tabler/icons-react";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import PageBanner from "@/shared/components/ui/PageBanner";
import { ROUTES } from "@/shared/utils/routes";
import NewOrderMessage from "../components/NewOrderMessage";
import OrderCard from "../components/OrderCard";
import OrderCardSkeleton from "../components/OrderCardSkeleton";
import { useNewOrder } from "../hooks/useNewOrder";
import { useOrders } from "../hooks/useOrders";

const SKELETON_COUNT = 3;

/** proxy.ts sends visitors to Login before they can open this page. */
export default function MyOrdersScreen() {
  const orders = useOrders();
  const newOrder = useNewOrder();

  return (
    <main className="bg-page">
      <PageBanner
        title="My Orders"
        subtitle="Track and manage your orders"
        icon={<IconPackage size={36} />}
      />

      <div className="animate-enter container space-y-4 py-8">
        <NewOrderMessage {...newOrder} />

        {orders.isPending && (
          <p role="status" className="sr-only">
            Loading your orders
          </p>
        )}

        <div className="*:first:enter-up-3 space-y-4">
          {orders.isPending &&
            Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <OrderCardSkeleton key={index} />
            ))}

          {orders.isError && !orders.data && (
            <ErrorState
              message={orders.error.message}
              onRetry={() => orders.refetch()}
              isRetrying={orders.isFetching}
            />
          )}

          {/* The place of a card order that is still on its way. */}
          {orders.data && newOrder.isWaiting && <OrderCardSkeleton />}

          {orders.data?.map((order) => (
            <OrderCard key={order._id} order={order} />
          ))}

          {orders.data?.length === 0 &&
            !newOrder.isWaiting &&
            !newOrder.isLate && (
              <EmptyState
                icon={<IconPackage size={36} />}
                title="No orders yet"
                text="When you place an order, you will find it here."
                action={{ label: "Start Shopping", href: ROUTES.shop }}
              />
            )}
        </div>
      </div>
    </main>
  );
}
