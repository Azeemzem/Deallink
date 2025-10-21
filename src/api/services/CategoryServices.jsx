import ApiClient from '../api-client/ApiClient'

export const getAdminCategory = async ({ id, page = 1, limit = 10 }) => {
  try {
    const res = await ApiClient.get(`/v1/catagory/${id}`, {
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

export const createCategory = async (formData) => {
  try {
    const token = localStorage.getItem('token')

    const res = await ApiClient.post('/v1/catagory', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    })

    return res.data
  } catch (error) {
    console.error('Offer creation error:', error.response || error)
    throw error
  }
}

export const updateAdminCategory = async ({ id, formData }) => {
  const token = localStorage.getItem('token')
  try {
    const res = await ApiClient.put(`/v1/catagory/${id}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    })
    // console.log('res.data: ', 'Offer updated successfully')
    return res.data
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to update user offer'
    )
  }
}

export const getAllCategories = async (params) => {
  try {
    const res = await ApiClient.get('/v1/catagory', { params })
    return res.data
  } catch (error) {
    console.error('Error in getAllCategories:', error.response || error)
    throw new Error(error?.response?.data?.message || 'Failed to fetch offers')
  }
}

export const getSingleCategroy = async (id) => {
  try {
    const res = await ApiClient.get(`/v1/catagory/${id}`)
    return res.data
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || 'Failed to fetch Single Offer'
    )
  }
}

export const deleteCategorybyId = async (id) => {
  const token = localStorage.getItem('token')

  try {
    const res = await ApiClient.delete(`v1/catagory/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        // 'Content-Type': 'application/json',
        'Content-Type': 'multipart/form-data',
      },
    })
    return res.data
  } catch (error) {
    throw new Error(error?.response?.data?.message || 'Failed to Delete Offer')
  }
}
