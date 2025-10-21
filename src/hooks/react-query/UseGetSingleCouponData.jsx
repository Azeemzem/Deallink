import { getSingleCoupon } from '@/api/services/CouponsServices'
import { QUERYKEYS } from '@/config/Query'
import { useQuery } from '@tanstack/react-query'

export const UseGetSingleCouponData = (id) => {
  return useQuery({
    queryKey: [QUERYKEYS.COUPONS.LIST, id],
    queryFn: () => getSingleCoupon(id),
    keepPreviousData: true,
    staleTime: 10000,
  })
}
