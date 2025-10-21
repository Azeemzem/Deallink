import { getAllOffers } from '@/api/services/OfferServices'
import { getAllPaymentsEntries } from '@/api/services/PaymentTableServices'
import { QUERYKEYS } from '@/config/Query'
import { useQuery } from '@tanstack/react-query'

export const UseGetAllPayments = (params = {}) => {
  return useQuery({
    queryKey: [QUERYKEYS.PAYMENTS.LIST, params],
    queryFn: () => getAllPaymentsEntries(params),
    enabled: !!params.page && !!params.limit, // <-- Optional safeguard
    keepPreviousData: true,
  })
}
