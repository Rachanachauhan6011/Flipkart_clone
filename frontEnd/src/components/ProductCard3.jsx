import React from 'react'

const product = [
  {
    id: 1,
    name: "Puzzels & Cubes",
    offer: "Up to 80% off",
    image: "https://rukminim2.flixcart.com/image/240/240/kl5hh8w0/puzzle/g/n/g/60-wooden-earth-jigsaw-puzzle-60-pcs-webby-original-imagyc8hsdztzdzb.jpeg?q=60"
  },
  {
    id: 2,
    name: "Musical Toys",
    offer: "Up to 75% off",
    image: "https://rukminim2.flixcart.com/image/240/240/kiqbma80-0/musical-toy/s/k/b/xylophone-guitar-wooden-kids-first-musical-sound-instrument-toy-original-imafyfszcjkjcwwz.jpeg?q=60"
  },
  {
    id: 3,
    name: "Tea Powder",
    price: "Up to 75 % off",
    image: "https://rukminim1.flixcart.com/image/240/240/kkimfm80/tea/z/n/1/premium-pouch-regular-tea-powder-tata-original-imafzuf2mnubzphd.jpeg?q=60"
  },
  {
    id: 4,
    name: "Breakfast Cereals",
    offer: "Up to 75% off",
    image: "https://rukminim1.flixcart.com/image/240/240/ks6ef0w0/cereal-flake/q/w/h/1-oats-veggies-masala-oats-pouch-yogabar-original-imag5suhzvwy3xh4.jpeg?q=60"
  },
  {
    id: 5,
    name: "Learning & Education",
    offer: "Up to 80% off",
    image: "https://rukminim1.flixcart.com/image/240/240/krgohow0/learning-toy/1/a/h/mapology-ultimate-indian-combo-india-with-capitals-map-puzzle-original-imag59f2vyh63v9x.jpeg?q=60"
  },
  {
    id: 6,
    name: "Honey",
    offer: "Up to 75% off",
    image: "https://rukminim1.flixcart.com/image/240/240/kcjexe80/honey/w/y/4/1-honey-saffola-original-imaftn9ppz2shxzg.jpeg?q=60"
  },
 
];
const ProductCard = ({ product }) => {
  return (
    <div className='bg-white rounded-2xl p-2 w-50 '>
      <img src={product.image} alt={product.name} className='h-40 mx-auto object-contain hover:scale-105' />
      <h2 className='text-lg font-semibold mt-3'>{product.name}</h2>
      <p className='text-gray-600'>{product.offer}</p>
    </div>
  )
}

const ProductCard2 = () => {
  return (
    <div className='h-auto  flex flex-col  bg-white '>
      <h1 className='text-2xl font-bold  p-5'>Sports, Healthcare & More</h1>
      <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5'>
        {product.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>


    </div>
  )
}

export default ProductCard2