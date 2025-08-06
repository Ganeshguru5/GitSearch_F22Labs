import React from 'react'

function CustomText({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <p className='text-neutral-950'>{children}</p>
  )
}

export default CustomText