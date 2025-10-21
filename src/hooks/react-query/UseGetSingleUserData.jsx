import { getSingleCoupon } from '@/api/services/CouponsServices'
import { getSingleUser } from '@/api/services/UserServices'
import { QUERYKEYS } from '@/config/Query'
import { useQuery } from '@tanstack/react-query'

export const UseGetSingleUserData = (id) => {
  return useQuery({
    queryKey: [QUERYKEYS.USERS.LIST, id],
    queryFn: () => getSingleUser(id),
    keepPreviousData: true,
    staleTime: 10000,
  })
}
