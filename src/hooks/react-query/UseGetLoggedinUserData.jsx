import { getSingleCoupon } from '@/api/services/CouponsServices'
import { getLoggedinUser } from '@/api/services/UserServices'
import { QUERYKEYS } from '@/config/Query'
import { useQuery } from '@tanstack/react-query'

export const UseGetLoggedinUserData = () => {
  return useQuery({
    queryKey: [QUERYKEYS.USERS.LIST],
    queryFn: () => getLoggedinUser(),
    keepPreviousData: true,
    staleTime: 10000,
  })
}
