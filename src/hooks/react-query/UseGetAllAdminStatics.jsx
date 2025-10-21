import { getDashboardStatics } from '@/api/services/OfferServices'
import { QUERYKEYS } from '@/config/Query'
import { useQuery } from '@tanstack/react-query'

export const UseGetDashboardsStatics = () => {
  return useQuery({
    queryKey: [QUERYKEYS.DASHBOARDSTATICS.LIST],
    queryFn: () => getDashboardStatics(),
    keepPreviousData: true,
  })
}
