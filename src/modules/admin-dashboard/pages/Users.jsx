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
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { QUERYKEYS } from '@/config/Query'
import { useGetAllUsers } from '@/hooks/react-query/UseGetAllUsers'
import { useNavigate } from 'react-router-dom'
import { updateUser } from '@/api/services/UserServices'
import userIcon from '@/assets/images/userIcon.png'

const Users = () => {
  const currentLang = i18n.language
  const ns = UseDynamicNamespace()
  const { t } = useTranslation([ns, 'static'])

  const [searchVal, setSearchVal] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const currentlanguage = i18n.language === 'ar' ? 'ARABIC' : 'ENGLISH'
  const imageUrl = import.meta.env.VITE_API_STORAGE_URL
  const [debouncedSearch, setDebouncedSearch] = useState(searchVal)
  const itemsPerPage = 15

  const { data: users, isLoading } = useGetAllUsers({
    limit: itemsPerPage,
    page: currentPage,
    language: currentlanguage,
    name: debouncedSearch,
  })

  useEffect(() => {
    const debounce = setTimeout(() => {
      setDebouncedSearch(searchVal.toLowerCase())
      setCurrentPage(1) // reset to first page on change
    }, 500)

    return () => clearTimeout(debounce)
  }, [searchVal])

  const queryClient = useQueryClient()
  const usersData = users?.payload?.records

  const totalRecords = users?.payload?.totalRecords || 0
  const totalPages = Math.ceil(totalRecords / itemsPerPage)

  const { mutateAsync: updateCurrentUser, isPending } = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERYKEYS.USERS.LIST],
      })
    },
    onError: (error) => {
      toast.error(error.message)
    },
  })

  const onActivatingClick = async (id) => {
    const formData = new FormData()
    formData.append('status', 'ACTIVE')

    await toast.promise(updateCurrentUser({ id, formData }), {
      loading: t('Activating user...', { ns: 'static' }),
      success: t('User Activated!', { ns: 'static' }),
    })
  }
  const onBlockingClick = async (id) => {
    const formData = new FormData()
    formData.append('status', 'BLOCKED')

    await toast.promise(updateCurrentUser({ id, formData }), {
      loading: t('Blocking user...', { ns: 'static' }),
      success: t('User Blocked!', { ns: 'static' }),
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
    category: [],
  })

  const [showCreateOfferForm, setShowCreateOfferForm] = useState(false)

  const columnHelper = createColumnHelper()

  const tableColumns = [
    columnHelper.accessor('name', {
      header: () => <div className='text-center'>{t('Name')}</div>,
      cell: (info) => (
        <div className='text-center font-semibold'>{info.getValue()}</div>
      ),
    }),

    columnHelper.accessor('email', {
      header: t('Email'),
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor('user_role', {
      header: t('Role'),
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor('image', {
      header: t('Image'),
      cell: ({ row }) => (
        <div className='flex justify-center'>
          <img
            src={row.original.image}
            alt='icon'
            className='w-8 h-8 rounded-full object-contain'
            onError={(e) => {
              e.target.onerror = null
              e.target.src = userIcon
            }}
          />
        </div>
      ),
    }),

    columnHelper.accessor('created_at', {
      header: t('Joined On'),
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

          INACTIVE: 'bg-yellow-100 text-yellow-700',
          'غير نشط': 'bg-yellow-100 text-yellow-700',

          BLOCKED: 'bg-red-100 text-red-700',
          محظور: 'bg-red-100 text-red-700',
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

  // console.log('usersData: ', usersData)
  const tableData = useMemo(() => {
    const arabicToEnglishMap = {
      الكل: 'ALL',
      تاجر: 'MERCHANT',
      مستهلك: 'CONSUMER',
    }

    const filterStatuses = filters?.status?.map((a) => {
      return arabicToEnglishMap[a] || a // If it's not in Arabic map, return as is
    })

    const filteredData = usersData?.filter((user) => {
      // If 'ALL' is selected or no status filter applied, return all
      if (filterStatuses.includes('ALL') || filterStatuses.length === 0)
        return true

      // Determine user's role as a string
      const role =
        user?.role_id === 1
          ? 'ADMIN'
          : user?.role_id === 2
            ? 'MERCHANT'
            : 'CONSUMER'

      // Only include user if their role matches one of the selected filters
      return filterStatuses.includes(role)
    })

    const formatDate = (dateStr) => {
      const date = new Date(dateStr)
      return date.toLocaleDateString('en-GB')
    }

    return filteredData?.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      user_role:
        user?.role_id === 1
          ? t('ADMIN')
          : user?.role_id === 2
            ? t('MERCHANT')
            : t('CONSUMER'),
      image: imageUrl + user.image,
      created_at: formatDate(user.created_at),
      status: user.status,
    }))
  }, [usersData, filters])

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
                    {currentLang === 'ar' ? t('Users') : 'Users'}
                  </h2>
                  <div className='flex gap-3'>
                    <Input
                      className='min-w-[200px]'
                      type='search'
                      placeholder={t('Search by user name')}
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
                ) : usersData?.length > 0 ? (
                  <div>
                    <TanDataTable
                      data={tableData}
                      columns={tableColumns}
                      showActions={true}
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
                    <p className='mb-4'>
                      You haven't added any users yet. Add your user to see it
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
                          options: [t('ALL'), t('MERCHANT'), t('CONSUMER')],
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

export default Users
