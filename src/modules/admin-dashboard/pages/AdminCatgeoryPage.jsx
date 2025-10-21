import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import '@/App.css'
import { Input } from '@/components/ui/input'
import ProfileNotification from '@/components/ProfileNotification'
// import { useTranslation } from 'react-i18next'
import { useTranslation } from 'react-i18next'
import i18n from '@/utils/i18n'
import { useNavigate, useSearchParams } from 'react-router-dom'
import FilterSidebar from '@/components/dashboardSide/FilterSidebar'
import UseDynamicNamespace from '@/components/UseDynamicNamespace'
import CreateCategoryForm from '@/components/dashboardCategory/CreateCategoryForm'
import { UseGetAllCategories } from '@/hooks/react-query/UseGetAllCategories'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createColumnHelper } from '@tanstack/react-table'
import { useUserStore } from '@/store/useUserStore'
import { deleteCategorybyId } from '@/api/services/CategoryServices'
import TableSkeletonLoader from '@/components/Loader/TableSkeletonLoader'
import DeleteModal from '@/components/Modals/DeleteModal'
import TanDataTable from '@/components/Tan-data-table/TanDataTable'
import DropdownActions from '@/components/Tan-data-table/TableDropdown'
import { QUERYKEYS } from '@/config/Query'
import toast from 'react-hot-toast'

const statusColors = {
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
  Pending: 'bg-yellow-100 text-yellow-700',
}

const AdminCatgeoryPage = () => {
  const currentLang = i18n.language
  const ns = UseDynamicNamespace()
  const { t } = useTranslation([ns, 'static'])
  const { user } = useUserStore()
  const userId = user?.user?.id
  const [searchParams, setSearchParams] = useSearchParams()
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 20
  const navigate = useNavigate()
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedCatgeoryId, setSelectedCategoryId] = useState(null)
  const queryClient = useQueryClient()
  const [searchVal, setSearchVal] = useState('')
  const [filters, setFilters] = useState({ title: [] })
  const [showFilter, setShowFilter] = useState(false)
  const imageUrl = import.meta.env.VITE_API_STORAGE_URL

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

  // console.log('debouncedSearch: ', debouncedSearch)

  const { data: adminCategoryData, isLoading } = UseGetAllCategories({
    limit: itemsPerPage,
    page: currentPage,
    language: currentlanguage,
    title: debouncedSearch,
  })

  // console.log('Admin category Data:', adminCategoryData)

  const categories = adminCategoryData?.payload?.records?.map((a) => a?.title)
  // console.log('Categories:', categories)

  const adminCategoryPageData = adminCategoryData?.payload?.records || []
  const totalPages = adminCategoryData?.payload?.totalPages || 0

  const tableData = useMemo(() => {
    const statusFilterActive =
      filters.title?.length && !filters.title.includes('ALL')
    const categoryFilterActive =
      filters.category?.length && !filters.category.includes('ALL')

    const filteredData = adminCategoryPageData.filter((category) => {
      const statusMatch = statusFilterActive // if statusMatch===true , then filtering is skipped, and all Categories are included.
        ? filters.title.includes(category.title)
        : true

      const categoryMatch = categoryFilterActive
        ? filters.category.includes(category.category)
        : true

      return statusMatch && categoryMatch
    })

    const formatDate = (dateStr) => {
      const date = new Date(dateStr)
      return date.toLocaleDateString('en-GB')
    }

    return filteredData.map((category) => ({
      id: category.id,
      title: category.title,
      icon: imageUrl + category.icon,
      language: t(category.language),
      created_at: formatDate(category.created_at),
    }))
  }, [adminCategoryPageData, filters])

  const columnHelper = createColumnHelper()
  const tableColumns = [
    columnHelper.accessor('icon', {
      header: () => <div className='text-center'>{t('Image')}</div>,
      cell: ({ row }) => (
        <div className='flex justify-center'>
          <img
            src={row.original.icon}
            alt='icon'
            className='w-10 h-10 object-contain'
          />
        </div>
      ),
    }),
    columnHelper.accessor('title', {
      header: () => <div className='text-center'>{t('Category Name')}</div>,
      cell: (info) => (
        <div className='text-center font-medium'>{info.getValue()}</div>
      ),
    }),
    columnHelper.accessor('language', {
      header: () => <div className='text-center'>{t('Language')}</div>,
      cell: (info) => <div className='text-center'>{info.getValue()}</div>,
    }),
    columnHelper.accessor('created_at', {
      header: () => <div className='text-center'>{t('Submitted On')}</div>,
      cell: (info) => <div className='text-center'>{info.getValue()}</div>,
    }),
  ]

  const { mutateAsync: deleteCategory, isLoading: deleteCategoryLoading } =
    useMutation({
      mutationFn: (id) => deleteCategorybyId(id),
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [QUERYKEYS.CATEGORIES.LIST],
        })
        setShowDeleteModal(false)
      },
    })

  const handleDeleteFn = async () => {
    if (!selectedCatgeoryId) return
    await toast.promise(deleteCategory(selectedCatgeoryId), {
      loading: t('Deleting Category...'),
      success: t('Category deleted successfully!'),
      error: (err) =>
        err?.response?.data?.message || 'Failed to delete category',
    })
  }

  const showCreateCategoryForm = searchParams.get('createForm') === 'true'
  const ShowNewCategoryCreationComponent = () => {
    searchParams.set('createForm', 'true')
    setSearchParams(searchParams)
  }

  return (
    <div className='min-h-screen overflow-y-auto flex flex-col flex-1 py-[15px] bg-gray-50'>
      <ProfileNotification />
      <div className='overflow-x-auto md:overflow-x-visible'>
        <Card>
          <CardContent className='p-0'>
            {showCreateCategoryForm ? (
              <div className='p-4'>
                <CreateCategoryForm />
              </div>
            ) : (
              <>
                <div className='p-4 gap-2 flex justify-between items-center'>
                  <h2 className='text-lg kumbh_sans_25'>
                    {currentLang === 'ar' ? t('Category') : 'Category'}
                  </h2>
                  <Button
                    onClick={ShowNewCategoryCreationComponent}
                    variant='default'
                    className='bg-green-800 hover:bg-green-700 kumbh_sans_sami_bold cursor-pointer text-white'
                  >
                    {t('Add New Category')}
                  </Button>
                </div>

                <div className='p-4 flex justify-between items-center gap-2'>
                  <Input
                    className='min-w-[200px]'
                    type='search'
                    placeholder={t('Search by category name')}
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                  />
                  <Button
                    className='cursor-pointer'
                    variant='outline'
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
                          setSelectedCategoryId(row.id)
                          setShowDeleteModal(true)
                        }}
                        onEdit={(row) =>
                          navigate(`/admin/adminCategory/${row.id}`)
                        }
                      />
                    )}
                  />
                ) : (
                  <div className='text-center text-gray-500 py-8'>
                    <p className='mb-4'>
                      You haven't added any Category yet. Add your category to
                      see it appear in the list.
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
                          label: t('Category'),
                          key: 'title',
                          // options: ['ALL', 'BEAUTY', 'SCIENCE', 'HEALTH CARE'],
                          options: categories?.map((a) => a),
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
                      {t('Previous')}
                    </Button>
                    <Button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((prev) => prev + 1)}
                      variant='outline'
                      className='cursor-pointer'
                      size='sm'
                    >
                      {t('Next')}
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
        title={t('Are you sure you want to delete this category?')}
        deleteText={deleteCategoryLoading ? t('Deleting...') : t('Delete')}
        cancelText={t('Cancel')}
        onCancel={() => {
          setSelectedCategoryId(null)
          setShowDeleteModal(false)
        }}
        onDelete={handleDeleteFn}
      />
    </div>
  )
}

export default AdminCatgeoryPage
