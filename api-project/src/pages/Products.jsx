import React, { useEffect, useState } from 'react'
import ProductCom from '../components/ProductCom';


const Products = () => {
  const [product, setProduct] = useState([])
  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then((data1) => setProduct(data1.products));
  }, [])

  console.log(product)

  return (
    <>
      <div className='container flex flex-wrap gap-5 justify-between'>
        {
          product.map((item) => {

            return (
              <ProductCom
                heading={item.description} imgSrc={item.thumbnail} price={item.price} rating={item.rating} />
            )
          }
          )
        }
      </div>
    </>
  )
}

export default Products
