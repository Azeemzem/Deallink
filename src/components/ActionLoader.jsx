import React from 'react'
import { ThreeDots } from 'react-loader-spinner'

const ActionLoader = () => {
  return (
    <div className='d-flex justify-content-center align-align-items-center'>
      <ThreeDots
        visible={true}
        height='25'
        width='25'
        color='#fff'
        radius='9'
        ariaLabel='three-dots-loading'
        wrapperStyle={{}}
        wrapperClass=''
      />
    </div>
  )
}

export default ActionLoader
