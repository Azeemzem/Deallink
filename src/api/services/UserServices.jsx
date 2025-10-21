import ApiClient from '../api-client/ApiClient'

export const createNewUser = async (formData) => {
  try {
    const token = localStorage.getItem('token')

    const res = await ApiClient.post('/v1/user', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        // 'Content-Type': 'multipart/form-data',
      },
    })

    return res.data
  } catch (error) {
    console.error('User creation error:', error.response || error)
    throw error
  }
}

export const updateResetUserPassowrd = async ({ id, formData }) => {
  try {
    const token = localStorage.getItem('token')

    if (!token) {
      throw new Error('No token found. Please log in again.')
    }

    // console.log('Making request with token:', token)

    const res = await ApiClient.post(`/v1/auth/reset/${id}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })

    return res.data
  } catch (error) {
    console.error('User password reset error:', error.response?.data || error)
    throw error
  }
}

export const updateUser = async ({ id, formData }) => {
  const token = localStorage.getItem('token')
  try {
    const res = await ApiClient.put(`/v1/user/${id}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        // 'Content-Type': 'application/json',
        'Content-Type': 'multipart/form-data',
      },
    })
    // console.log('res.data: ', 'User updated successfully')
    return res.data
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to update user offer'
    )
  }
}

export const getAllUsers = async (params) => {
  const token = localStorage.getItem('token')
  try {
    const res = await ApiClient.get('/v1/user', {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return res.data
  } catch (error) {
    console.error('Error in getAllUsers:', error.response || error)
    throw new Error(error?.response?.data?.message || 'Failed to fetch users')
  }
}

export const getSingleUser = async (id) => {
  const token = localStorage.getItem('token')
  try {
    const res = await ApiClient.get(`/v1/user/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return res.data
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || 'Failed to fetch Single User'
    )
  }
}

export const getLoggedinUser = async () => {
  const token = localStorage.getItem('token')
  try {
    const res = await ApiClient.get(`/v1/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return res.data
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || 'Failed to fetch Single User'
    )
  }
}

export const deleteUserbyId = async (id) => {
  const token = localStorage.getItem('token')

  try {
    const res = await ApiClient.delete(`v1/user/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
    return res.data
  } catch (error) {
    throw new Error(error?.response?.data?.message || 'Failed to Delete User')
  }
}
