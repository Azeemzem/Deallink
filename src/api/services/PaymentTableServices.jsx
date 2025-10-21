import ApiClient from '../api-client/ApiClient'

export const getAllPaymentsEntries = async (params) => {
  const token = localStorage.getItem('token')
  try {
    const res = await ApiClient.get('/v1/escrow', {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return res.data
  } catch (error) {
    console.error('Error in getAllPaymentsEntries:', error.response || error)
    throw new Error(error?.response?.data?.message || 'Failed to fetch users')
  }
}
