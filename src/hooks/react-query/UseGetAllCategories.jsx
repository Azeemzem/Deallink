import { getAllCategories } from '@/api/services/CategoryServices'
import { QUERYKEYS } from '@/config/Query'
import { useQuery } from '@tanstack/react-query'

export const UseGetAllCategories = (params = {}) => {
  return useQuery({
    queryKey: [QUERYKEYS.CATEGORIES.LIST, params],
    queryFn: () => getAllCategories(params),
    enabled: !!params.page && !!params.limit, // <-- Optional safeguard
    keepPreviousData: true,
  })
}

// export const UseGetAllCategories = ({ page, limit, language, title }) => {
//   return useQuery({
//     queryKey: [QUERYKEYS.CATEGORIES.LIST, page, limit, language, title],
//     queryFn: () => getAllCategories({ page, limit, language, title }),
//     enabled: !!page && !!limit,
//     keepPreviousData: true,
//   })
// }
