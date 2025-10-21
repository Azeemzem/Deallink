import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import '@/App.css'
import { Input } from '@/components/ui/input'
import ProfileNotification from '@/components/ProfileNotification'
import { useTranslation } from 'react-i18next'
import i18n from '@/utils/i18n'
import FilterSidebar from '@/components/dashboardSide/FilterSidebar'
import UseDynamicNamespace from '@/components/UseDynamicNamespace'
import { createColumnHelper } from '@tanstack/react-table'
import TanDataTable from '@/components/Tan-data-table/TanDataTable'
import DropdownActions from '@/components/Tan-data-table/TableDropdown'
import { useUserStore } from '@/store/useUserStore'
import { useNavigate, useSearchParams } from 'react-router-dom'
import TableSkeletonLoader from '@/components/Loader/TableSkeletonLoader'
import { useGetAllOffers } from '@/hooks/react-query/UseGetAllOffers'
import DeleteModal from '@/components/Modals/DeleteModal'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteOfferbyId } from '@/api/services/OfferServices'
import { QUERYKEYS } from '@/config/Query'
import toast from 'react-hot-toast'
import CreateCoupensForm from '@/components/dashboardSide/CreateCoupensForm'
import { UseGetAllCoupons } from '@/hooks/react-query/UseGetAllCoupons'
import { deleteDiscountbyId } from '@/api/services/CouponsServices'
import { UseGetLoggedinUserData } from '@/hooks/react-query/UseGetLoggedinUserData'

const CouponsPage = () => {
  const currentLang = i18n.language
  const ns = UseDynamicNamespace()
  const { t } = useTranslation([ns, 'static'])
  const { user } = useUserStore()
  const userId = user?.user?.id
  const [searchParams, setSearchParams] = useSearchParams()
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 15
  const navigate = useNavigate()
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedCouponId, setSelectedCouponId] = useState(null)
  const queryClient = useQueryClient()
  const [searchVal, setSearchVal] = useState('')
  const [filters, setFilters] = useState({ status: [], category: [] })
  const [showFilter, setShowFilter] = useState(false)

  const currentlanguage = i18n.language === 'ar' ? 'ARABIC' : 'ENGLISH'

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

  const [debouncedSearch, setDebouncedSearch] = useState(searchVal)

  useEffect(() => {
    const debounce = setTimeout(() => {
      setDebouncedSearch(searchVal.toLowerCase())
      setCurrentPage(1) // reset to first page on change
    }, 500)

    return () => clearTimeout(debounce)
  }, [searchVal])

  const { data: couponsData, isLoading } = UseGetAllCoupons({
    page: currentPage,
    limit: itemsPerPage,
    language: currentlanguage,
    code: debouncedSearch,
  })

  const { data: SingleUser } = UseGetLoggedinUserData()
  const SingleUserData = SingleUser?.payload || null
  const user_role_id = SingleUserData?.role_id

  // console.log('couponsData:', couponsData)

  const couponsRecordData = couponsData?.payload?.records || []
  const totalPages = couponsData?.payload?.totalPages || 0

  // console.log('filters: ', filters)

  const tableData = useMemo(() => {
    const arabicToEnglishMap = {
      الكل: 'ALL',
      نشط: 'ACTIVE',
      مستخدم: 'USED',
      منتهي: 'EXPIRED',
    }

    const filterStatuses = filters?.status?.map((a) => {
      return arabicToEnglishMap[a] || a // If it's not in Arabic map, return as is
    })

    const statusFilterActive =
      filterStatuses?.length && !filterStatuses.includes('ALL')
    const categoryFilterActive =
      filters.category?.length && !filters.category.includes('ALL')

    const filteredData = couponsRecordData.filter((coupon) => {
      const statusMatch = statusFilterActive // if statusMatch===true , then filtering is skipped, and all offers are included.
        ? filterStatuses.includes(coupon.status)
        : true

      const categoryMatch = categoryFilterActive
        ? filters.category.includes(coupon.category)
        : true

      return statusMatch && categoryMatch
    })

    const formatDate = (dateStr) => {
      const date = new Date(dateStr)
      return date.toLocaleDateString('en-GB')
    }

    // console.log('filteredData: ', filteredData)

    return filteredData.map((coupon) => ({
      id: coupon.id,
      offer: coupon.offer?.title,
      code: coupon.code,
      discount_type: t(coupon.discount_type),
      value: coupon.value,
      usage_limit: coupon.usage_limit,
      used_count: coupon.used_count ?? 0,
      expiry_date: formatDate(coupon.expiry_date),
      status: t(coupon.status),
    }))
  }, [couponsRecordData, filters])

  const columnHelper = createColumnHelper()
  const tableColumns = [
    columnHelper.accessor(`offer`, {
      header: t('Offer Name'),
      cell: (info) => (
        <div className='text-start font-medium'>{info.getValue()}</div>
      ),
    }),
    columnHelper.accessor('code', {
      header: t('Code'),
      cell: (info) => (
        <div className='text-center font-medium'>{info.getValue()}</div>
      ),
    }),
    columnHelper.accessor('discount_type', {
      header: t('Discount Type'),
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('value', {
      header: t('Value'),
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('usage_limit', {
      header: t('Usage Limit'),
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('used_count', {
      header: t('Usage'),
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('expiry_date', {
      header: t('Expiry Date'),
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

          USED: 'bg-yellow-100 text-yellow-700',
          مستخدم: 'bg-yellow-100 text-yellow-700',

          EXPIRED: 'bg-red-100 text-red-700',
          منتهي: 'bg-red-100 text-red-700',
        }

        const formattedStatus =
          status?.charAt(0).toUpperCase() + status?.slice(1).toLowerCase()
        return (
          <span
            className={`text-[12px] py-[5px] px-5 rounded-full font-bold flex items-center justify-center max-w-[140px] ${statusStyles[status] || ''
              }`}
          >
            {formattedStatus}
          </span>
        )
      },
    }),
  ]

  const { mutateAsync: deleteCoupon, isLoading: deleteOfferLoading } =
    useMutation({
      mutationFn: (id) => deleteDiscountbyId(id),
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [QUERYKEYS.COUPONS.LIST],
        })
        setShowDeleteModal(false)
      },
    })

  const handleDeleteFn = async () => {
    if (!selectedCouponId) return
    await toast.promise(deleteCoupon(selectedCouponId), {
      loading: t('Deleting coupon...'),
      success: t('Coupon deleted successfully!'),

      error: (err) => err?.response?.data?.message || 'Failed to delete coupon',
    })
  }

  const showCreateOfferForm = searchParams.get('createForm') === 'true'
  const ShowNewOfferCreationComponent = () => {
    searchParams.set('createForm', 'true')
    setSearchParams(searchParams)
  }

  return (
    <div className='min-h-screen overflow-y-auto flex flex-col flex-1 py-[15px] bg-gray-50'>
      <ProfileNotification />
      <div className='overflow-x-auto md:overflow-x-visible'>
        <Card>
          <CardContent className='p-0'>
            {showCreateOfferForm ? (
              <div className='p-4'>
                <CreateCoupensForm />
              </div>
            ) : (
              <>
                <div className='p-4 gap-2 flex justify-between items-center'>
                  <h2 className='text-lg kumbh_sans_25'>
                    {currentLang === 'ar' ? t('Coupons') : 'Coupons'}
                  </h2>
                  <Button
                    onClick={ShowNewOfferCreationComponent}
                    variant='default'
                    className='bg-green-800 hover:bg-green-700 kumbh_sans_sami_bold cursor-pointer text-white'
                  >
                    {t('Add New Coupon')}
                  </Button>
                </div>

                <div className='p-4 flex justify-between items-center gap-2'>
                  <Input
                    className='min-w-[200px]'
                    type='search'
                    placeholder={t('Search by coupon code')}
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

                {isLoading ? (
                  <TableSkeletonLoader rows={8} />
                ) : tableData?.length > 0 ? (
                  <TanDataTable
                    data={tableData}
                    columns={tableColumns}
                    showActions={true}
                    showSort={false}
                    actions={(row) => (
                      <DropdownActions
                        rowData={row}
                        showView={false}
                        showEdit={true}
                        showDelete={true}
                        showReport={false}
                        showRepost={false}
                        onDelete={(row) => {
                          setSelectedCouponId(row.id)
                          setShowDeleteModal(true)
                        }}
                        onEdit={(row) => {
                          user_role_id === 1
                            ? navigate(`/admin/edit-coupon/${row.id}`)
                            : navigate(`/user/edit-coupon/${row.id}`)
                        }}
                      />
                    )}
                  />
                ) : (
                  <div className='text-center text-gray-500 py-8'>
                    <p className='mb-4'>
                      You haven't added any coupon yet. Add your coupon to see
                      it appear in the list.
                    </p>
                  </div>
                )}

                {showFilter && (
                  <div ref={filterRef}>
                    <FilterSidebar
                      filters={filters}
                      setFilters={setFilters}
                      applyFilters={() => setShowFilter(false)}
                      closeFilter={() => setShowFilter(false)}
                      filterOptions={[
                        {
                          label: t('Status'),
                          key: 'status',
                          options: [
                            t('ALL'),
                            t('ACTIVE'),
                            t('USED'),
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
                      onClick={() => setCurrentPage((prev) => prev - 1)}
                      variant='outline'
                      className='cursor-pointer'
                      size='sm'
                    >
                      {currentLang === 'ar' ? t('Previous') : 'Previous'}
                    </Button>
                    <Button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((prev) => prev + 1)}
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

      <DeleteModal
        isVisible={showDeleteModal}
        title={t('Are you sure you want to delete this coupon?')}
        deleteText={deleteOfferLoading ? t('Deleting...') : t('Delete')}
        cancelText={t('Cancel')}
        onCancel={() => {
          setSelectedCouponId(null)
          setShowDeleteModal(false)
        }}
        onDelete={handleDeleteFn}
      />
    </div>
  )
}

export default CouponsPage
