import ApiClient from '../api-client/ApiClient'

export const getCoupon = async ({ id, page = 1, limit = 10 }) => {
  try {
    const res = await ApiClient.get(`/v1/discountcode/${id}`, {
      params: {
        page,
        limit,
      },
    })
    return res.data
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to fetch user offers'
    )
  }
}

export const createNewCoupon = async (formData) => {
  try {
    const token = localStorage.getItem('token')

    const res = await ApiClient.post('/v1/discountcode', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        // 'Content-Type': 'multipart/form-data',
      },
    })

    return res.data
  } catch (error) {
    console.error('Coupon creation error:', error.response || error)
    throw error
  }
}

export const updateCoupon = async ({ id, formData }) => {
  const token = localStorage.getItem('token')
  try {
    const res = await ApiClient.put(`/v1/discountcode/${id}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
    // console.log('res.data: ', 'Coupon updated successfully')
    return res.data
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to update user discountcode'
    )
  }
}

export const getAllCouponsEntries = async (params) => {
  const token = localStorage.getItem('token')

  try {
    const res = await ApiClient.get('/v1/discountcode', {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    return res.data
  } catch (error) {
    console.error('Error in getAllCouponsEntries:', error.response || error)
    throw new Error(error?.response?.data?.message || 'Failed to fetch offers')
  }
}

export const getSingleCoupon = async (id) => {
  const token = localStorage.getItem('token')

  if (!token) {
    throw new Error('No authentication token found')
  }

  try {
    const res = await ApiClient.get(`/v1/discountcode/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return res.data
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || 'Failed to fetch single coupon'
    )
  }
}

export const deleteDiscountbyId = async (id) => {
  const token = localStorage.getItem('token')

  try {
    const res = await ApiClient.delete(`v1/discountcode/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        // 'Content-Type': 'application/json',
        'Content-Type': 'multipart/form-data',
      },
    })
    return res.data
  } catch (error) {
    throw new Error(error?.response?.data?.message || 'Failed to Delete Coupon')
  }
}
