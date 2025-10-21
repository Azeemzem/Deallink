import { getAllUsers } from '@/api/services/UserServices'
import { QUERYKEYS } from '@/config/Query'
import { useQuery } from '@tanstack/react-query'

export const useGetAllUsers = (params = {}) => {
  return useQuery({
    queryKey: [QUERYKEYS.USERS.LIST, params],
    queryFn: () => getAllUsers(params),
    enabled: !!params.page && !!params.limit, // <-- Optional safeguard
    keepPreviousData: true,
  })
}
