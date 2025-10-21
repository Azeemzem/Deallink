import { getAllCouponsEntries } from '@/api/services/CouponsServices'
import { QUERYKEYS } from '@/config/Query'
import { useQuery } from '@tanstack/react-query'

export const UseGetAllCoupons = (params = {}) => {
  return useQuery({
    queryKey: [QUERYKEYS.COUPONS.LIST, params],
    queryFn: () => getAllCouponsEntries(params),
    enabled: !!params.page && !!params.limit, // <-- Optional safeguard
    keepPreviousData: true,
  })
}
