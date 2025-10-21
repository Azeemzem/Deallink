import { getSingleOffer } from '@/api/services/OfferServices'
import { QUERYKEYS } from '@/config/Query'
import { useQuery } from '@tanstack/react-query'

export const useGetSingleOffer = (id, token) => {
  return useQuery({
    queryKey: [QUERYKEYS.OFFER.OFFER_DETAILS, id],
    queryFn: () => getSingleOffer(id, token),
    keepPreviousData: true,
    staleTime: 10000,
  })
}
