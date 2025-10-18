import React from 'react'
import Script from 'next/script'

const page = () => {
  return (
    <div>
      <Script>
        {`
        alert("welcome to home pages") `
        }

      </Script>
      i am home pages not main page




    </div>
  )
}

export default page
export const metadata = {
  title: " Home Facebook- Connect with the world",
  description: "This is home of facebook we can connect with the world",
};