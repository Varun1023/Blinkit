import React, { createContext, useEffect, useState } from 'react'



export const Blinkitcontext = createContext()

export default function Websitecontext({ children }) {

  const [cart, Setcart] = useState(JSON.parse(localStorage.getItem("blinkit")) ?? [])

  useEffect(() => {
    localStorage.setItem("blinkit", JSON.stringify(cart))
  }, [cart])

  let[total, setTotal] = useState(1)

  return (
    <Blinkitcontext value={{ cart, Setcart,total, setTotal}}>
      {children}
    </Blinkitcontext>
  )
}
