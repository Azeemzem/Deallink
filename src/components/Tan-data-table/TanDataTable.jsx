import React, { useState } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table'
import sortIcon from '@/assets/svgs/chevron-sort.svg'
import { t } from 'i18next'

function TanDataTable({
  columns = [],
  data = [],
  showCheckbox = false,
  onRowSelect = () => {},
  showSort = false,
  showActions = false,
  actions = () => null,
  className = '',
}) {
  const columnHelper = createColumnHelper()
  const [sorting, setSorting] = useState([])

  const baseColumns = []

  if (showCheckbox) {
    baseColumns.push(
      columnHelper.display({
        id: 'select',
        header: () => <input type='checkbox' />,
        cell: ({ row }) => (
          <input type='checkbox' onChange={() => onRowSelect(row.original)} />
        ),
        size: 40,
      })
    )
  }

  columns.forEach((col) => {
    baseColumns.push({
      ...col,
      enableSorting: col.showSort === true || col.enableSorting === true,
    })
  })

  if (showActions) {
    baseColumns.push(
      columnHelper.display({
        id: 'actions',
        header: t('Actions'),
        cell: ({ row }) => (
          <div className='relative flex justify-center'>
            {actions(row.original)}
          </div>
        ),
        size: 60,
      })
    )
  }

  const table = useReactTable({
    data,
    columns: baseColumns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <div
      // className={`overflow-x-auto overflow-y-visible no_scrollbar ${className}`}
      className={`overflow-x-auto overflow-y-visible scrollbar ${className}`}
    >
      <div className='relative w-full'>
        <table className=' text-sm text-center w-full border-collapse'>
          <thead className='text-[#252525]'>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header, index) => (
                  <th
                    key={header.id}
                    className={`px-5 py-3 text-sm font-semibold md:min-w-[200px] min-w-[190px] border border-[#2525251A] 
                      ${
                        header.column.getCanSort()
                          ? 'cursor-pointer select-none'
                          : ''
                      }
                      ${
                        index === 0 ? 'text-start rounded-tl-xl' : 'text-center'
                      }
                      ${
                        index === headerGroup.headers.length - 1
                          ? 'rounded-tr-xl'
                          : ''
                      }
                    `}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    {header.column.getCanSort() && (
                      <span className='ml-1 inline-block align-middle w-3 h-3'>
                        {header.column.getIsSorted() === 'asc' ? (
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='2'
                              d='M5 15l7-7 7 7'
                            />
                          </svg>
                        ) : header.column.getIsSorted() === 'desc' ? (
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='2'
                              d='M19 9l-7 7-7-7'
                            />
                          </svg>
                        ) : (
                          <img src={sortIcon} alt='sort icon' className='w-5' />
                        )}
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row, rowIndex) => (
              <tr
                key={row.id}
                className='bg-white hover:bg-[var(--primary-color-hover-light)] transition-colors duration-200'
              >
                {row.getVisibleCells().map((cell, colIndex) => (
                  <td
                    key={cell.id}
                    className={`px-5 py-[7px] border border-[#2525251A] 
                      ${colIndex === 0 ? 'text-start' : 'text-center'}
                      ${
                        rowIndex === table.getRowModel().rows.length - 1 &&
                        colIndex === 0
                          ? 'rounded-bl-xl'
                          : ''
                      }
                      ${
                        rowIndex === table.getRowModel().rows.length - 1 &&
                        colIndex === row.getVisibleCells().length - 1
                          ? 'rounded-br-xl'
                          : ''
                      }
                    `}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TanDataTable
