import React, { useContext, useEffect, useState } from 'react'
import Header from './Commoncomponets/Header'
import Footer from './Commoncomponets/Footer'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { Blinkitcontext } from './Context/Websitecontext'
import { ToastContainer, toast } from 'react-toastify';



export default function Checkout() {

  const [singleData, setSingleData] = useState({})

  let { cart, Setcart } = useContext(Blinkitcontext)

  // console.log(cart)

  let pId = useParams().id

  let productDetails = () => {
    axios.get(`https://dummyjson.com/products/${pId}`)
      .then((ress) => {
        setSingleData(ress.data)
      })
      .catch((error) => {
        console.log(error)
      })
  }


  // console.log(singleData)

  useEffect(() => {
    productDetails()


  }, [])


  // add to cart



  let addtocart = (sdata) => {


    let productobj = {
      id: sdata.id,
      title: sdata.title,
      image: sdata.thumbnail,
      price: sdata.price,
      brand: sdata.brand,
      quantity: 1
    }

    let isalready = cart.some((item, index) => {
      if (item.id == productobj.id) {
        return item
      }
    })

    // console.log(isalready)

    if (isalready == true) {
      toast.warning("Item Already Added to Cart");

    }

    else {
      Setcart([...cart, productobj])
      toast.success("Item Added to Cart!");

    }



    // console.log(productobj)
    


  }



  return (
    <div>
      <ToastContainer />
      <Header />
      <div className="body w-[100%] flex">
        <div className="image w-[50%]  ">
          <img src={singleData.thumbnail} alt="image" className='mx-auto ' />
          <div className="flex  ">
            {singleData.images?.map((v, i) => {
              return (
                <img src={v} alt="" key={i} width={150} className='mx-auto border' />
              )
            })}
          </div>
        </div>
        <div className="info w-[50%] ">

          <h1 className='mb-[5px]'> {singleData.title}</h1>
          <p className='mb-[20px]'>  {singleData.description}</p>
          <h2 className='mb-[10px]'>PRICE: ₹{singleData.price}</h2>

          <button onClick={() => addtocart(singleData)} type="button" className=" my-[50px] focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800">Add To Cart</button>
        </div>
      </div>
      <Footer />
    </div>
  )
}
