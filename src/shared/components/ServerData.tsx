"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import type { ServerList } from "@/shared/services/serverLists";

type Props = { lists: ServerList[]; children: ReactNode };

/**
 * Puts the lists that the server has read where useProducts, useCategories and
 * the other hooks look for them. So the page starts with its data.
 */
export default function ServerData({ lists, children }: Props) {
  const queryClient = useQueryClient();

  // useState runs this once, before the children are drawn.
  useState(() => {
    for (const { queryKey, data, readAt } of lists) {
      // Data that the browser already has is as new as this, or newer.
      if (queryClient.getQueryData(queryKey) === undefined) {
        queryClient.setQueryData(queryKey, data, { updatedAt: readAt });
      }
    }
  });

  return children;
}
