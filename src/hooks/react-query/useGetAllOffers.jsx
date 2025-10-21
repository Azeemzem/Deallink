import { getAllOffers } from '@/api/services/OfferServices'
import { QUERYKEYS } from '@/config/Query'
import { useQuery } from '@tanstack/react-query'

export const useGetAllOffers = (params = {}) => {
  return useQuery({
    queryKey: [QUERYKEYS.OFFER.ALL_OFFERS, params],
    queryFn: () => getAllOffers(params),
    enabled: !!params.page && !!params.limit, // <-- Optional safeguard
    keepPreviousData: true,
  })
}
