"use client"

import { useMemo } from "react"
import { useProductsStore } from "@/store/product.store"

export function Pagination() {
  const page = useProductsStore(s => s.page)
  const totalPages = useProductsStore(s => s.getTotalPages())
  const setPage = useProductsStore(s => s.setPage)

  

  const pages = useMemo(() => {
    const delta = 2
    const range: number[] = []

    const start = Math.max(1, page - delta)
    const end = Math.min(totalPages, page + delta)

    for (let i = start; i <= end; i++) {
      range.push(i)
    }

    return range
  }, [page, totalPages])

  const goPrev = () => setPage(page - 1)
  const goNext = () => setPage(page + 1)

  return (
    <nav
      aria-label="Paginação de produtos"
      className="flex items-center justify-center gap-2 mt-8 flex-wrap"
    >

      <button
        onClick={goPrev}
        disabled={page === 1}
        className="px-3 py-2 text-sm border rounded-md hover:bg-gray-100 disabled:opacity-40"
      >
        ← Anterior
      </button>

      {pages[0] > 1 && (
        <>
          <PageBtn n={1} current={page} onClick={setPage} />
          {pages[0] > 2 && <Dots />}
        </>
      )}

      {pages.map(p => (
        <PageBtn key={p} n={p} current={page} onClick={setPage} />
      ))}

      {pages[pages.length - 1] < totalPages && (
        <>
          {pages[pages.length - 1] < totalPages - 1 && <Dots />}
          <PageBtn n={totalPages} current={page} onClick={setPage} />
        </>
      )}


      <button
        onClick={goNext}
        disabled={page === totalPages}
        className="px-3 py-2 text-sm border rounded-md hover:bg-gray-100 disabled:opacity-40"
      >
        Próxima →
      </button>

    </nav>
  )
}

function PageBtn({
  n,
  current,
  onClick
}: {
  n: number
  current: number
  onClick: (p: number) => void
}) {
  const active = n === current

  return (
    <button
      onClick={() => onClick(n)}
      aria-current={active ? "page" : undefined}
      className={`
        px-3 py-2 text-sm border rounded-md transition
        ${active
          ? "bg-indigo-600 text-white border-indigo-600"
          : "hover:bg-gray-100"
        }
      `}
    >
      {n}
    </button>
  )
}

function Dots() {
  return <span className="px-2 text-gray-400">…</span>
}
