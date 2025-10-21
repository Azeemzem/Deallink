import ApiClient from '../api-client/ApiClient'

export const getUserOffers = async ({ id, page = 1, limit = 10 }) => {
  try {
    const res = await ApiClient.get(`/v1/offer/${id}`, {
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

export const createUserOffer = async (formData) => {
  try {
    const token = localStorage.getItem('token')

    const res = await ApiClient.post('/v1/offer/', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        // 'Content-Type': 'application/json',
        'Content-Type': 'multipart/form-data',
      },
    })

    return res.data
  } catch (error) {
    console.error('Offer creation error:', error.response || error)
    throw error
  }
}

export const updateUserOffer = async ({ id, formData }) => {
  const token = localStorage.getItem('token')
  try {
    const res = await ApiClient.put(`/v1/offer/${id}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        // 'Content-Type': 'application/json',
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

export const getDashboardStatics = async () => {
  const token = localStorage.getItem('token')
  try {
    const res = await ApiClient.get('/v1/offer/stats/', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    // console.log('res: ', res)
    return res.data
  } catch (error) {
    console.error('Error in Admin Statics:', error.response || error)
    throw new Error(error?.response?.data?.message || 'Failed to fetch statics')
  }
}

export const getAllOffers = async (params) => {
  try {
    const res = await ApiClient.get('/v1/offer', { params })
    return res.data
  } catch (error) {
    console.error('Error in getAllOffers:', error.response || error)
    throw new Error(error?.response?.data?.message || 'Failed to fetch offers')
  }
}

export const getSingleOffer = async (id, token) => {
  try {
    const res = await ApiClient.get(`/v1/offer/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        // 'Content-Type': 'application/json',
        'Content-Type': 'multipart/form-data',
      },
    })
    return res.data
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || 'Failed to fetch Single Offer'
    )
  }
}

export const deleteOfferbyId = async (id) => {
  const token = localStorage.getItem('token')

  try {
    const res = await ApiClient.delete(`v1/offer/${id}`, {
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

export const deleteOfferPackageEntryById = async (data) => {
  const token = localStorage.getItem('token')

  try {
    const res = await ApiClient.delete(`v1/offer/`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      data, // axios DELETE must use { data: ... } for body
    })
    return res.data
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || 'Failed to Delete Offer Package'
    )
  }
}
