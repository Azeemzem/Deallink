import { getSingleCategroy } from '@/api/services/CategoryServices'
import { getSingleOffer } from '@/api/services/OfferServices'
import { QUERYKEYS } from '@/config/Query'
import { useQuery } from '@tanstack/react-query'

export const UseGetSingleCategoryData = (id) => {
  return useQuery({
    queryKey: [QUERYKEYS.CATEGORIES.LIST],
    queryFn: () => getSingleCategroy(id),
    keepPreviousData: true,
    staleTime: 10000,
  })
}
