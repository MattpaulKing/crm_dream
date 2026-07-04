import { ColumnHeader, createColumnSnippet, renderComponent } from "$lib/components/ui/data-table";
import type { Column, ColumnDef } from "@tanstack/table-core";
import type { usersAccessGetFlat } from "..";

type UsersAccess = Awaited<ReturnType<typeof usersAccessGetFlat>>[number]

function renderHeader({ column, label, filterType, filterValues }: { column: Column<UsersAccess, unknown>, label: string, filterType?: "includesString" | "arrIncludesSome", filterValues?: string[] }) {
  return renderComponent(ColumnHeader, { label, col: column, filterType, filterValues })
}
export type UsersAccessTableFilterOptions = {
  accessTypeLabels: string[];
  accessTypes: string[];
}

export function usersAccessTableColumnsCreate(filters: UsersAccessTableFilterOptions): ColumnDef<UsersAccess>[] {
  return [
    {
      accessorKey: "accessType",
      header: ({ column }) => renderHeader({ column, label: "Access Type", filterType: "arrIncludesSome", filterValues: filters.accessTypeLabels }),
      cell: ({ row }) => createColumnSnippet({ row, key: "accessType" }),
      enableGrouping: true,
      filterFn: "arrIncludesSome",
    },
    {
      accessorKey: "label",
      header: ({ column }) => renderHeader({ column, label: "Access To", filterType: "arrIncludesSome", filterValues: filters.accessTypeLabels }),
      cell: ({ row }) => createColumnSnippet({ row, key: "label" }),
      enableGrouping: true,
      filterFn: "arrIncludesSome"
    },
    {
      accessorKey: "firstName",
      header: ({ column }) => renderHeader({ column, label: "First Name", filterType: "includesString" }),
      cell: ({ row }) => createColumnSnippet({ row, key: "firstName" }),
      enableGrouping: false,
      filterFn: "includesString",
      aggregatedCell: ' '
    },
    {
      accessorKey: "lastName",
      header: ({ column }) => renderHeader({ column, label: "Last Name", filterType: "includesString" }),
      cell: ({ row }) => createColumnSnippet({ row, key: "lastName" }),
      enableGrouping: false,
      filterFn: "includesString",
      aggregatedCell: (d) => d.getValue()
    },
    {
      accessorKey: "read",
      header: ({ column }) => renderHeader({ column, label: "Read", filterType: "arrIncludesSome" }),
      cell: ({ row }) => createColumnSnippet({ row, key: "read" }),
      enableGrouping: false,
      filterFn: "arrIncludesSome",
      aggregatedCell: (d) => d.getValue()
    }
  ]
}
