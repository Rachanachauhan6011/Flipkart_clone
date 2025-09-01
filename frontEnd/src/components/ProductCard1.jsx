import React from 'react'

const product = [
  {
    id: 1,
    name: "Best Truewireless headphones",
    price: "From ₹999",
    image: "https://rukminim1.flixcart.com/image/240/240/l58iaa80/headphone/k/z/m/nord-buds-ce-oneplus-original-imagfyk4hyvgg6ze.jpeg?q=60"
  },
  {
    id: 2,
    name: "Printers",
    
    price: "From ₹3999",
    image: "https://rukminim1.flixcart.com/image/240/240/xif0q/printer/5/n/5/deskjet-2723-hp-original-imah4sqjpqwyqzzs.jpeg?q=60"
  },
  {
    id: 3,
    name: "Fastrack Smart Watches",
    price: "From ₹1,399",
    image: "https://rukminim1.flixcart.com/image/240/240/xif0q/smartwatch/5/v/s/-original-imagxrhetgfuebnn.jpeg?q=60"
  },
  {
    id: 4,
    name: "Monitors",
    price: "From ₹9999",
    image: "https://rukminim1.flixcart.com/image/240/240/xif0q/monitor/b/x/x/-original-imah7rn68zxjzbqx.jpeg?q=60"
  },
  {
    id: 5,
    name: "Projectors",
    price: "From ₹6990",
    image: "https://rukminim1.flixcart.com/image/240/240/xif0q/projector/q/7/6/i9-pro-10-ei9027-led-projector-egate-original-imah5e3bggu5qcgp.jpeg?q=60"
  },
  {
    id: 6,
    name: "Best selling Mobiles",
    price: "From ₹499",
    image: "https://rukminim1.flixcart.com/image/240/240/kcf4lu80/speaker/mobile-tablet-speaker/h/u/f/srs-xb23-sony-original-imaftk66vjxp86h5.jpeg?q=60"
  },
];
const ProductCard = ({ product }) => {
  return (
    <div className='bg-white rounded-2xl p-2 w-50 '>
      <img src={product.image} alt={product.name} className='h-40 mx-auto object-contain hover:scale-105' />
      <h2 className='text-lg font-semibold mt-3'>{product.name}</h2>
      <p className='text-gray-600'>{product.price}</p>
    </div>
  )
}

const ProductCard1 = () => {
  return (
    <div className='h-auto  flex flex-col  bg-white '>
      <h1 className='text-2xl font-bold  p-5'>Best of Electronics</h1>
      <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5'>
        {product.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
        <div className='flex h-full w-full'>
          <img src="https://rukminim1.flixcart.com/fk-p-flap/1060/1620/image/ce3cf81edb760559.jpg?q=60" alt="" />
        </div>
      </div>


    </div>
  )
}

export default ProductCard1