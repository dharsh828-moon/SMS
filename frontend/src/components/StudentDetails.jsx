import React from 'react'

const StudentDetails = ({name,email,age,course}) => {
  return (
    <div className='border-2 bg-blue-100 border-blue-600 p-4 m-4'>
    <h2 className='text-xl font-bold text-violet-700'>Student Details</h2>
    <h3 className='text-sm font-bold text-violet-500'>{name}</h3>
    <p className='text-sm font-bold text-violet-500'>{email}</p>
    <p className='text-sm font-bold text-violet-500'>Age: {age}</p>
    <p className='text-sm font-bold text-violet-500'>Course: {course}</p>
    </div>
  )
}

export default StudentDetails