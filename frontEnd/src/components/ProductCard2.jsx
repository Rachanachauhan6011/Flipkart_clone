import React from 'react'

const product = [
  {
    id: 1,
    name: "Coffee Powder",
    offer: "Up to 80% off",
    image: "https://rukminim1.flixcart.com/image/240/240/kzzw5u80/coffee/s/b/x/-original-imagbwf3wvhzfh5z.jpeg?q=60"
  },
  {
    id: 2,
    name: "Greared Cycles",
    offer: "Up to 70% off",
    image: "https://rukminim1.flixcart.com/image/240/240/l111lzk0/cycle/m/r/e/xc-900-grey-lite-26-15-5-cradiac-21-gear-120-original-imagczuzpxeweczm.jpeg?q=60"
  },
  {
    id: 3,
    name: "Best of Action Toys",
    price: "Up to 70 % off",
    image: "https://rukminim1.flixcart.com/image/240/240/kzegk280/action-figure/9/v/t/3-30155-mcfarlane-2-5-original-imagbeyyzehpyk2m.jpeg?q=60"
  },
  {
    id: 4,
    name: "Top Seling Stationery",
    offer: "Up to 60% off",
    image: "https://rukminim1.flixcart.com/image/240/240/kx50gi80/pen/h/z/k/119766-flair-original-imag9nzubznagufg.jpeg?q=60"
  },
  {
    id: 5,
    name: "Soft Toys",
    offer: "Up to 60% off",
    image: "https://rukminim2.flixcart.com/image/240/240/jxz0brk0/stuffed-toy/n/t/s/4-feet-pink-very-beautiful-best-quality-for-special-gift-125-13-original-imafgv92puzkdytg.jpeg?q=60"
  },
  {
    id: 6,
    name: "Dry Fruits",
    offer: "Up to 75% off",
    image: "https://rukminim2.flixcart.com/image/240/240/k6fd47k0/nut-dry-fruit/p/z/7/200-100-natural-california-pouch-happilo-original-imafzvw2tcazeur6.jpeg?q=60"
  },
   {
    id: 6,
    name: "Food Spreads",
    offer: "Up to 75% off",
    image: "https://rukminim2.flixcart.com/image/240/240/klzhq4w0/jam-spread/w/q/u/510-chocolate-peanut-butter-crunchy-510g-jar-nut-butter-original-imagyzpqqfaguxny.jpeg?q=60"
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
      <h1 className='text-2xl font-bold  p-5'>Beauty, Food, Toys & More</h1>
      <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5'>
        {product.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>


    </div>
  )
}

export default ProductCard2