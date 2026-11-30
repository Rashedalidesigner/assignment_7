import Footer from '@/components/layout/public/footer'
import Header from '@/components/layout/public/header'
import React, { ReactNode } from 'react'

const layout = ({children}:{children:ReactNode}) => {
  return (
    <div className='flex flex-col min-h-full'>
      <Header/>
      {children}
      <Footer/>
    </div>
  )
}

export default layout
