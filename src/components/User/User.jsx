import React from 'react'
import {useParams} from 'react-router-dom'

function User() {
  const {userid} = useParams()
  return (
    <div className='bg-green-300 text-black text-3xl p-4 text-center text-bold'>User:{userid}</div>
  )
}

export default User