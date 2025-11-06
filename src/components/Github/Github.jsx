import React, { useEffect,useState } from 'react'

function Github() {
  const [data, setData] = useState([])
  useEffect(() => {
      fetch('https://api.github.com/users/hiteshchaudhary')
      .then(responce => responce.json())
      .then(data => {
        console.log(data)
        setData(data)
      })
  }, [])
  
  return (
    <div className='bg-gray-600 text-3xl text-white text-center m-4 p-4'>Github Followers : {data.followers}</div>
  )
}

export default Github