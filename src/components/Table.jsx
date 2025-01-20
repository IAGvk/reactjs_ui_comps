import { useState } from "react";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

const defaultData = [
  {
    firstName: "tanner",
    lastName: "linsley",
    age: 24,
    visits: 100,
    progress: 50,
  },
  {
    firstName: "tandy",
    lastName: "miller",
    age: 40,
    visits: 40,
    progress: 80,
  },
  {
    firstName: "joe",
    lastName: "dirte",
    age: 45,
    visits: 20,
    progress: 10,
  },
];

const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor("firstName", {
    header: () => <span className="px-6 py-3 bg-primary block rounded-tl-lg">First Name</span>,
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
  }),
  columnHelper.accessor((row) => row.lastName, {
    id: "lastName",
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
    header: () => <span className="px-6 py-3 bg-primary block">Last Name</span>,
  }),
  columnHelper.accessor("age", {
    header: () => <span className="px-6 py-3 bg-primary block">Age</span>,
    cell: (info) => info.renderValue(),
  }),
  columnHelper.accessor("visits", {
    header: () => <span className="px-6 py-3 bg-primary block">Visits</span>,
  }),
  columnHelper.accessor("progress", {
    header: ()=><span className="px-6 py-3 bg-primary block rounded-tr-lg">Profile Progress</span>,
  }),
];

function Table() {
  const [data, _setData] = useState(() => [...defaultData]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="pb-3 bg-white  rounded-lg">
      <table className="min-w-full text-sm text-left text-gray-500 rounded-lg">
        <thead className="text-xs text-secondary uppercase  rounded-lg">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="rounded-lg">
              {headerGroup.headers.map((header) => (
                <th key={header.id} scope="col" >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="border-b hover:bg-gray-50 ">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-6 py-4">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Table;
