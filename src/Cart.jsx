import React, { useContext, useEffect, useState } from 'react'
import Header from './Commoncomponets/Header'
import Footer from './Commoncomponets/Footer'
import { Blinkitcontext } from './Context/Websitecontext'


export default function Cart() {

  // let { cart, Setcart, total, Settotal } = useContext(Blinkitcontext)
  let { cart, Setcart, total, setTotal } = useContext(Blinkitcontext)



  let sum = 0;
  useEffect(() => {
    cart.forEach((v) => {
      sum += (v.quantity) * (v.price)
    })


    setTotal(sum)
  }, [cart])


  return (
    <div>

      <Header />
      <div className="">
        <div className="container mx-auto mt-10">
          <div className="flex shadow-md my-10">
            <div className="w-3/4 bg-white px-10 py-10">
              <div className="flex justify-between border-b pb-8">
                <h1 className="font-semibold text-2xl">Shopping Cart</h1>
                <h2 className="font-semibold text-2xl">3 Items</h2>
              </div>
              <div className="flex mt-10 mb-5">
                <h3 className="font-semibold text-gray-600 text-xs uppercase w-2/5">Product Details</h3>
                <h3 className="font-semibold text-center text-gray-600 text-xs uppercase w-1/5 text-center">Quantity</h3>
                <h3 className="font-semibold text-center text-gray-600 text-xs uppercase w-1/5 text-center">Price</h3>
                <h3 className="font-semibold text-center text-gray-600 text-xs uppercase w-1/5 text-center">Total</h3>
              </div>


              {cart.length == 0 ?
                "No Item Added in the Cart"
                :
                cart.length > 0 ?
                  cart.map((item, index) => {
                    return (
                      <Carditem item={item} key={index} />
                    )
                  })
                  :
                  "Please Wait"}


            </div>

            <div id="summary" className="w-1/4 px-8 py-10">
              <h1 className="font-semibold text-2xl border-b pb-8">Order Summary</h1>
              <div className="flex justify-between ">
                <span>
                  Total Amount
                </span>

                <span >
                  {(total).toFixed(2)}
                </span>


              </div>

              <div className="flex justify-between ">
                <span>
                  GST
                </span>

                <span>
                  18%
                </span>


              </div>
              <div className="border-t mt-8">
                <div className="flex font-semibold justify-between py-6 text-sm uppercase">
                  <span>Total cost</span>
                  <span>${((total)*18/100 + (total)).toFixed(2)}</span>
                </div>
                <button className="bg-indigo-500 font-semibold hover:bg-indigo-600 py-3 text-sm text-white uppercase w-full">Checkout</button>
              </div>
            </div>

          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}


let Carditem = ({ item }) => {

  let { cart, Setcart } = useContext(Blinkitcontext)

  //making counter for inc. and dec. quantity

  let [counter, Setcounter] = useState(item.quantity || 1)

  useEffect(() => {
    let newdata = cart.filter((v, i) => {
      if (v.id == item.id) {
        return v.quantity = counter

      }
      return v
    })

    Setcart(newdata)
  }, [counter])

  return (
    <div className="flex items-center hover:bg-gray-100 -mx-8 px-6 py-5">
      <div className="flex w-2/5">
        <div className="w-20">
          <img className="h-24" src={item.image} alt="" />
        </div>
        <div className="flex flex-col justify-between ml-4 flex-grow">
          <span className="font-bold text-sm">{item.title}</span>
          <span className="text-red-500 text-xs">{item.brand}</span>
          <a href="#" className="font-semibold hover:text-red-500 text-gray-500 text-xs">Remove id:- {item.id}</a>
        </div>
      </div>
      <div className="flex justify-center w-1/5">

        <button className='text-[20px] font-bold' onClick={() => counter > 1 ? Setcounter(counter - 1) : ""}>-</button>

        <input className="mx-2 border text-center w-8" type="text" Value={counter} />

        <button className='text-[20px] font-bold' onClick={() => counter < 10 ? Setcounter(counter + 1) : ""}>+</button>

      </div>
      <span className="text-center w-1/5 font-semibold text-sm">${item.price}</span>
      <span className="text-center w-1/5 font-semibold text-sm">${((item.price) * (item.quantity)).toFixed(2)}</span>
    </div>
  )
}


