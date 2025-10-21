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
import { useGetAllOffers } from '@/hooks/react-query/UseGetAllOffers'
import { createColumnHelper } from '@tanstack/react-table'
import TanDataTable from '@/components/Tan-data-table/TanDataTable'
import DropdownActions from '@/components/Tan-data-table/TableDropdown'
import TableSkeletonLoader from '@/components/Loader/TableSkeletonLoader'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateUserOffer } from '@/api/services/OfferServices'
import toast from 'react-hot-toast'
import { QUERYKEYS } from '@/config/Query'
import { useLocation, useParams } from 'react-router-dom'

const AdminOfferPage = () => {
  const currentLang = i18n.language
  const ns = UseDynamicNamespace()
  const { t } = useTranslation([ns, 'static'])

  const location = useLocation()
  // console.log(location.pathname)
  const CurrentPagePath = location.pathname

  const [searchVal, setSearchVal] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const currentlanguage = i18n.language === 'ar' ? 'ARABIC' : 'ENGLISH'

  const [debouncedSearch, setDebouncedSearch] = useState(searchVal)
  const itemsPerPage = 15

  const { data: offers, isLoading } = useGetAllOffers({
    limit: itemsPerPage,
    page: currentPage,
    language: currentlanguage,
    title: debouncedSearch,
  })

  useEffect(() => {
    const debounce = setTimeout(() => {
      setDebouncedSearch(searchVal.toLowerCase())
      setCurrentPage(1) // reset to first page on change
    }, 500)

    return () => clearTimeout(debounce)
  }, [searchVal])

  const queryClient = useQueryClient()
  const offersData = offers?.payload?.records

  const totalRecords = offers?.payload?.totalRecords || 0
  const totalPages = Math.ceil(totalRecords / itemsPerPage)

  const { mutateAsync: updateOffer, isPending } = useMutation({
    mutationFn: updateUserOffer,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERYKEYS.OFFER.ALL_OFFERS],
      })
    },
    onError: (error) => {
      toast.error(error.message)
    },
  })

  const onApprovedClick = async (id) => {
    const formData = new FormData()
    formData.append('status', 'ACTIVE')

    await toast.promise(updateOffer({ id, formData }), {
      loading: t('Approving offer...', { ns: 'static' }),
      success: t('Offer Approved!', { ns: 'static' }),
    })
  }
  const onRejectClick = async (id) => {
    const formData = new FormData()
    formData.append('status', 'REJECTED')

    await toast.promise(updateOffer({ id, formData }), {
      loading: t('Rejecting offer...', { ns: 'static' }),
      success: t('Offer Rejected!', { ns: 'static' }),
    })
  }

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
    category: [],
  })

  const [showCreateOfferForm, setShowCreateOfferForm] = useState(false)

  const columnHelper = createColumnHelper()

  const tableColumns = [
    columnHelper.accessor('offerName', {
      header: t('Offer Name'),
      cell: (info) => (
        <div className='text-start font-semibold'>{info.getValue()}</div>
      ),
    }),

    columnHelper.accessor('merchant', {
      header: t('Merchant'),
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('category', {
      header: t('Category'),
      cell: (info) => info.getValue(),
    }),
    // columnHelper.accessor('original_price', {
    //   header: t('Original Price'),
    //   cell: (info) => info.getValue(),
    // }),
    // columnHelper.accessor('discounted_price', {
    //   header: t('Discounted Price'),
    //   cell: (info) => info.getValue(),
    // }),
    columnHelper.accessor('redemptions', {
      header: t('Redemptions'),
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('submitted_on', {
      header: t('Submitted On'),
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('status', {
      header: t('Status'),
      cell: (info) => {
        const rawStatus = info.getValue()
        const status = rawStatus?.toUpperCase()

        const statusStyles = {
          ACTIVE: 'bg-green-100 text-green-700',
          نشط: 'bg-green-100 text-green-700',

          EXPIRED: 'bg-[#F2F2F2] text-[#252525]',
          منتهي: 'bg-[#F2F2F2] text-[#252525]',

          REJECTED: 'bg-red-100 text-red-700',
          مرفوض: 'bg-red-100 text-red-700',

          PENDING: 'bg-yellow-100 text-yellow-700',
          'قيد الانتظار': 'bg-yellow-100 text-yellow-700',
        }

        const formattedStatus =
          status?.charAt(0).toUpperCase() + status?.slice(1).toLowerCase()

        return (
          <span
            className={`text-[12px] py-[5px] px-5 rounded-full font-bold flex items-center justify-center max-w-[140px] ${statusStyles[status] || ''
              }`}
          >
            {t(formattedStatus)}
          </span>
        )
      },
    }),
  ]

  const tableData = useMemo(() => {
    const arabicToEnglishMap = {
      الكل: 'ALL',
      نشط: 'ACTIVE',
      'قيد الانتظار': 'PENDING',
      مرفوض: 'REJECTED',
    }

    const filterStatuses = filters?.status?.map((a) => {
      return arabicToEnglishMap[a] || a // If it's not in Arabic map, return as is
    })

    // console.log('filterStatuses: ', filterStatuses)

    const statusFilterActive =
      filterStatuses?.length && !filterStatuses.includes('ALL')
    const categoryFilterActive =
      filters.category?.length && !filters.category?.title?.includes('ALL')

    const filteredData = offersData?.filter((offer) => {
      const statusMatch = statusFilterActive
        ? filterStatuses?.includes(offer.status)
        : true

      const categoryMatch = categoryFilterActive
        ? filters?.category?.includes(offer.category?.title)
        : true

      return statusMatch && categoryMatch
    })
    const formatDate = (dateStr) => {
      const date = new Date(dateStr)
      return date.toLocaleDateString('en-GB')
    }

    return filteredData?.map((offer) => ({
      id: offer.id,
      offerName: offer.title,
      merchant: offer.user?.name,
      views: offer.views ?? 0,
      category: offer.category?.title,
      // original_price: offer?.packages[0]?.original_price,
      // discounted_price: offer?.packages[0]?.discounted_price,
      redemptions: offer.redemptions_limit ?? 0,
      submitted_on: `${formatDate(offer.created_at)}`,
      status: t(offer.status),
    }))
  }, [offersData, filters])

  // console.log('tableData: ', tableData)

  return (
    <div
      className={`min-h-screen overflow-y-auto flex flex-col flex-1 py-[15px] bg-gray-50`}
    >
      {CurrentPagePath === '/admin/offerPage' && <ProfileNotification />}
      <div className='overflow-x-auto md:overflow-x-visible'>
        <Card>
          <CardContent className='p-0'>
            {showCreateOfferForm ? (
              <div className='w-full bg-amber-200'>
                <CreateOfferForm goBack={() => setShowCreateOfferForm(false)} />
              </div>
            ) : (
              <>
                <div className='p-4 flex justify-between items-center'>
                  <h2 className='text-lg kumbh_sans_25'>
                    {CurrentPagePath === '/admin/offerPage'
                      ? currentLang === 'ar'
                        ? t('Offers')
                        : 'Offers'
                      : currentLang === 'ar'
                        ? t('Offers needing review')
                        : 'Offers needing review'}
                  </h2>
                  <div className='flex gap-3'>
                    <Input
                      className='min-w-[200px]'
                      type='search'
                      placeholder={t('Search by offer name')}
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
                ) : offersData?.length > 0 ? (
                  <div>
                    <TanDataTable
                      data={tableData}
                      columns={tableColumns}
                      showActions={CurrentPagePath === '/admin/offerPage'}
                      showSort={false}
                      actions={(row) => (
                        // console.log("Row passed to DropdownActions:", row),
                        <DropdownActions
                          rowData={row}
                          showView={false}
                          showEdit={false}
                          showDelete={false}
                          showReport={false}
                          showRepost={false}
                          showApproved={true}
                          showRejected={true}
                          onRejected={(row) => onRejectClick(row.id)}
                          onApproved={(row) => onApprovedClick(row.id)}
                        />
                      )}
                    />
                  </div>
                ) : (
                  <div className='text-center text-gray-500 py-8'>
                    <p className='mb-4'>
                      You haven't added any offers yet. Add your offer to see it
                      appear in the list.
                    </p>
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
                          ],
                        },
                        // {
                        //   label: 'Category',
                        //   key: 'category',
                        //   options: ['BEAUTY', 'HEALTH CARE', 'SCIENCE'],
                        // },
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

export default AdminOfferPage
