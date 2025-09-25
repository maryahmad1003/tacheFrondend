import { useMemo } from "react";

export function usePagination({ total, pageSize, currentPage }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const pages = useMemo(() => {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }, [totalPages]);
  return { totalPages, pages };
}