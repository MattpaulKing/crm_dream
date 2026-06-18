import type { Column, ColumnDef } from "@tanstack/table-core";
import type { groupUsersGet } from "../rpc/groupUsersGet.remote";
import { ColumnHeader, createColumnSnippet, renderComponent } from "$lib/components/ui/data-table";
import { default as GroupUsersTableRowActions } from "./GroupUsersTableRowActions.svelte";
import { GroupTableRowActions } from "..";

type GroupUsers = Awaited<ReturnType<typeof groupUsersGet>>[number]

function renderHeader({ column, label, filterType, filterValues }: { column: Column<GroupUsers, unknown>, label: string, filterType?: "includesString" | "arrIncludesSome", filterValues?: string[] }) {
  return renderComponent(ColumnHeader, { label, col: column, filterType, filterValues })
}

export type GroupUsersTableFilterOptions = {
  groupLabel: string[];
  role: string[];
}

export function groupUsersTableColumnsCreate(filters: GroupUsersTableFilterOptions): ColumnDef<GroupUsers>[] {
  return [
    {
      accessorKey: "groupLabel",
      header: ({ column }) => renderHeader({ column, label: "Group Label", filterType: "arrIncludesSome", filterValues: filters.groupLabel }),
      cell: ({ row }) => createColumnSnippet({ row, key: "groupLabel" }),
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
      accessorKey: "role",
      header: ({ column }) => renderHeader({ column, label: "Role", filterType: "arrIncludesSome", filterValues: filters.role }),
      cell: ({ row }) => createColumnSnippet({ row, key: "role" }),
      enableGrouping: false,
      filterFn: "arrIncludesSome",
      aggregatedCell: (d) => d.getValue()
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) =>
        renderComponent(GroupUsersTableRowActions, { ...row.original }),
      aggregatedCell: ({ row }) => renderComponent(GroupTableRowActions, { id: row.original.groupId })
    }
  ]
}
