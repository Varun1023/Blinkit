import React, { useCallback, useEffect, useState } from 'react'
import Header from './Commoncomponets/Header'
import Footer from './Commoncomponets/Footer'
import { Link } from 'react-router-dom'
import axios from 'axios'





export default function Buymenu() {

  const [pdata, Setpdata] = useState([])

  let [updateurl,Setudapteurl] = useState("")

 

  const displaydata = () => {

    let Api;

    if(updateurl == ""){
      Api = "https://dummyjson.com/products?limit=200"
    }

    else{
      Api = updateurl;
    }
    axios.get(Api)
      .then((ress) => {
        Setpdata(ress.data.products);

      })

      .catch((error) => {
        console.log(error)
      })

  }


  const [storecat, Setstorecat] = useState([])

  const cat = () => {
    axios.get("https://dummyjson.com/products/categories")
      .then((ress) => {
        Setstorecat(ress.data)
      })
      .catch((error) => {
        console.log(error.message)
      })

  }



  useEffect(() => {
    displaydata()
    
  }, [updateurl])

  useEffect(()=>{
    cat()
  },[])


  let geturl = useCallback((cat)=>{
     Setudapteurl(cat)
  },[])



  return (
    <div>
      <Header />
      <div className="main  mx-auto container w-[1400px]">
        <div className="buyhead">
          <h1 className='p-[8px]'>Buy Chips & Crisps Online</h1>
        </div>

        <div className="buybody  w-[100%] grid grid-cols-[15%_auto] ">
          {/* Slider Bar */}
          <div className="sidebar   h-[500px] overflow-y-scroll  ">

            <ul className="w-48 text-sm font-medium  bg-white border border-gray-200 rounded-lg ">

              {storecat.length > 0
                ?
                storecat.map((v, i) => {
                  return (
                    <Category item={v} key={i} geturl={geturl} />
                  )
                })
                :
                "please wait ......"
              }
            </ul>
          </div>

          {/* Slider Bar Ends*/}

          {/* Menu  Starts*/}

          <div className="menu  grid grid-cols-6  gap-[3px] overflow-y-scroll h-[500px] ">

            {pdata.length > 0 ?
              pdata.map((v, i) => {
                return (
                  <Card item={v} key={i} />
                )
              })
              : "Please Wait........"}

          </div>

          {/* Menu  Ends*/}
        </div>


      </div>

      <br />
      <Footer />
    </div>
  )
}


const Card = ({ item }) => {

  // console.log("item", item)

  return (
    <div className="  ">
     
    <div className="flex">
       <div className="w-60 rounded-lg shadow border p-2 relative m-[6px]  ">
        {/* Offer Badge */}
        <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-1 py-0.5 rounded-sm">
          {item.discountPercentage}
        </div>



        {/* Product Image */}
        <div className="w-full flex justify-center items-center mb-2">
          <Link to={`/checkout/${item.id}`}  > <img
            src={item.thumbnail}
            alt="product"
            className="max-h-full object-contain"
          /></Link>

        </div>

        {/* Delivery Time */}
        <div className="text-green-700 text-xs flex items-center gap-1 mb-1">
          <span>🕒</span>
          <span className='bg-[blue] text-[white] p-[4px] rounded'>ID: {item.id}</span>
        </div>

        {/* Product Title */}
        <h3 className="text-sm font-semibold leading-tight mb-1">
          {item.title}
        </h3>

        {/* Weight Dropdown */}
        <p className="text-xs text-gray-600 mb-2">{item.stock} ▼</p>

        {/* Price Section */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-semibold">₹{item.price}</span>
            <span className="line-through text-gray-400 text-xs ml-1">₹{((item.price) + 20).toFixed(2)}</span>
          </div>
          <button className="border border-green-600 text-green-600 text-sm px-2 py-0.5 rounded">
            ADD
          </button>
        </div>
      </div>
    </div>
    </div>
  )
}

const Category = ({ item,geturl }) => {

 
  return (
    <div className="pic1  text-center mb-[4px]">

      <li onClick={()=>geturl(item.url)}  className="w-full px-4 py-2 border-b border-gray-200   rounded-t-lg dark:border-gray-600 text-start cursor-pointer">{item.name}</li>

    </div>
  )
}