import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import '@/App.css'
import { Input } from '@/components/ui/input'
import ProfileNotification from '@/components/ProfileNotification'
import { useTranslation } from 'react-i18next'
import i18n from '@/utils/i18n'
import FilterSidebar from '@/components/dashboardSide/FilterSidebar'
import CreateOfferForm from '@/components/dashboardSide/CreateOfferForm'
import UseDynamicNamespace from '@/components/UseDynamicNamespace'
import { createColumnHelper } from '@tanstack/react-table'
import TanDataTable from '@/components/Tan-data-table/TanDataTable'
import DropdownActions from '@/components/Tan-data-table/TableDropdown'
import TableSkeletonLoader from '@/components/Loader/TableSkeletonLoader'
import { useNavigate } from 'react-router-dom'
import { UseGetAllPayments } from '@/hooks/react-query/UseGetAllPayments'

const PaymentsPage = () => {
  const currentLang = i18n.language
  const ns = UseDynamicNamespace()
  const { t } = useTranslation([ns, 'static'])

  const [searchVal, setSearchVal] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const currentlanguage = i18n.language === 'ar' ? 'ARABIC' : 'ENGLISH'
  const imageUrl = import.meta.env.VITE_API_STORAGE_URL
  const [debouncedSearch, setDebouncedSearch] = useState(searchVal)
  const itemsPerPage = 15

  const { data: payments, isLoading } = UseGetAllPayments({
    limit: itemsPerPage,
    page: currentPage,
    language: currentlanguage,
    escrow_txn_id: debouncedSearch,
  })

  // console.log('debouncedSearch:', debouncedSearch)

  useEffect(() => {
    const debounce = setTimeout(() => {
      setDebouncedSearch(searchVal.toLowerCase())
      setCurrentPage(1) // reset to first page on change
    }, 500)

    return () => clearTimeout(debounce)
  }, [searchVal])

  const paymentsData = payments?.payload?.records
  // console.log('payments: ', paymentsData)

  const totalRecords = payments?.payload?.totalRecords || 0
  const totalPages = Math.ceil(totalRecords / itemsPerPage)

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1)
    }
  }

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1)
    }
  }

  const [showFilter, setShowFilter] = useState(false)
  const filterRef = useRef(null)

  const navigate = useNavigate()

  useEffect(() => {
    function handleClickOutside(event) {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setShowFilter(false)
      }
    }

    if (showFilter) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showFilter])

  const [filters, setFilters] = useState({
    status: [],
  })

  const [showCreateOfferForm, setShowCreateOfferForm] = useState(false)

  const columnHelper = createColumnHelper()

  const tableColumns = [
    columnHelper.accessor('escrow_txn_id', {
      header: () => <div className='text-center'>{t(`Payment Id`)}</div>,
      cell: (info) => (
        <div className='text-center font-semibold'>{info.getValue()}</div>
      ),
    }),

    columnHelper.accessor('total_price', {
      header: t('Amount'),
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor('created_at', {
      header: t('Date'),
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor('status', {
      header: () => <div className='text-center w-full'>{t(`Status`)}</div>, // Center header
      cell: (info) => {
        const rawStatus = info.getValue()
        const status = rawStatus?.toUpperCase()

        const statusStyles = {
          ACTIVE: 'bg-green-100 text-green-700',
          نشط: 'bg-green-100 text-green-700',

          PENDING: 'bg-yellow-100 text-yellow-700',
          'قيد الانتظار': 'bg-yellow-100 text-yellow-700',

          BLOCKED: 'bg-red-100 text-red-700',
          محظور: 'bg-red-100 text-red-700',
        }

        const formattedStatus =
          status?.charAt(0).toUpperCase() + status?.slice(1).toLowerCase()

        return (
          <div className='flex justify-center w-full'>
            <span
              className={`text-[12px] py-[5px] px-5 rounded-full font-bold flex items-center justify-center ${statusStyles[status] || ''
                }`}
            >
              {formattedStatus}
            </span>
          </div>
        )
      },
    }),
  ]

  const tableData = useMemo(() => {
    const arabicToEnglishMap = {
      الكل: 'ALL',
      نشط: 'ACTIVE',
      'قيد الانتظار': 'PENDING',
      منتهي: 'EXPIRED',
      مرفوض: 'REJECTED',
    }

    const filterStatuses = filters?.status?.map((a) => {
      return arabicToEnglishMap[a] || a // If it's not in Arabic map, return as is
    })

    const statusFilterActive =
      filterStatuses?.length && !filterStatuses.includes('ALL')
    const filteredData = paymentsData?.filter((offer) => {
      const statusMatch = statusFilterActive
        ? filterStatuses.includes(offer.status)
        : true

      return statusMatch
    })

    const formatDate = (dateStr) => {
      const date = new Date(dateStr)
      return date.toLocaleDateString('en-GB')
    }

    return filteredData?.map((user) => ({
      id: user.id,
      name: user.name,
      escrow_txn_id: user.escrow_txn_id,
      total_price: user.total_price,
      image: imageUrl + user.image,
      created_at: formatDate(user.created_at),
      status: t(user.status),
    }))
  }, [paymentsData, filters])

  // console.log('tableData: ', tableData)
  return (
    <div
      className={`min-h-screen overflow-y-auto flex flex-col flex-1 py-[15px] bg-gray-50`}
    >
      <ProfileNotification />
      <div className='overflow-x-auto md:overflow-x-visible'>
        <Card>
          <CardContent className='p-0'>
            {showCreateOfferForm ? (
              <div className='p-4'>
                <CreateOfferForm goBack={() => setShowCreateOfferForm(false)} />
              </div>
            ) : (
              <>
                <div className='p-4 flex justify-between items-center'>
                  <h2 className='text-lg kumbh_sans_25'>
                    {currentLang === 'ar' ? t('Payments') : 'Payments '}
                  </h2>
                  <div className='flex gap-3'>
                    <Input
                      className='min-w-[200px]'
                      type='search'
                      placeholder={t('Search by payment Id')}
                      value={searchVal}
                      onChange={(e) => setSearchVal(e.target.value)}
                    />
                    <Button
                      variant='outline'
                      className='cursor-pointer'
                      onClick={() => setShowFilter(!showFilter)}
                    >
                      {t('Filters')}
                    </Button>
                  </div>
                </div>

                {isLoading ? (
                  <div>
                    <TableSkeletonLoader rows={8} />
                  </div>
                ) : paymentsData?.length > 0 ? (
                  <div>
                    <TanDataTable
                      data={tableData}
                      columns={tableColumns}
                      // showActions={true}
                      showSort={false}
                      actions={(row) => (
                        // console.log("Row passed to DropdownActions:", row),
                        <DropdownActions
                          rowData={row}
                          showView={false}
                          showEdit={true}
                          showDelete={false}
                          showReport={false}
                          showRepost={false}
                          showApproved={false}
                          showRejected={false}
                          showActive={true}
                          showBlock={true}
                          onBlocked={(row) => onBlockingClick(row.id)}
                          onActive={(row) => onActivatingClick(row.id)}
                          onEdit={(row) => navigate(`/admin/users/${row.id}`)}
                        />
                      )}
                    />
                  </div>
                ) : (
                  <div className='text-center text-gray-500 py-8'>
                    <p className='mb-4'>You haven't get any payment yet.</p>
                  </div>
                )}

                {showFilter && (
                  <div ref={filterRef}>
                    <FilterSidebar
                      filters={filters}
                      setFilters={setFilters}
                      closeFilter={() => setShowFilter(false)}
                      filterOptions={[
                        {
                          label: t('Status'),
                          key: 'status',
                          options: [
                            t('ALL'),
                            t('ACTIVE'),
                            t('PENDING'),
                            t('REJECTED'),
                            t('EXPIRED'),
                          ],
                        },
                      ]}
                    />
                  </div>
                )}

                <div className='flex justify-between items-center p-4 border-t text-sm'>
                  <span>
                    {currentLang === 'ar'
                      ? `${t('Page')} ${currentPage} ${t('of')} ${totalPages}`
                      : `Page ${currentPage} of ${totalPages}`}
                  </span>
                  <div className='space-x-2'>
                    <Button
                      disabled={currentPage === 1}
                      onClick={handlePrev}
                      variant='outline'
                      className='cursor-pointer'
                      size='sm'
                    >
                      {currentLang === 'ar' ? t('Previous') : 'Previous'}
                    </Button>
                    <Button
                      disabled={currentPage === totalPages}
                      onClick={handleNext}
                      variant='outline'
                      className='cursor-pointer'
                      size='sm'
                    >
                      {currentLang === 'ar' ? t('Next') : 'Next'}
                    </Button>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default PaymentsPage
