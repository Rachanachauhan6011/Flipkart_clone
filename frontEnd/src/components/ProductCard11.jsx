import React from 'react'

const product = [
    {
        id: 1,
        name: "Godrej, Refrigerators",
        price: "From ₹7,240",
        image: "https://rukminim2.flixcart.com/image/240/240/xif0q/refrigerator-new/n/v/q/-original-imahdzzyngnhfadz.jpeg?q=60"
    },
    {
        id: 2,
        name: "Double Door Refrigerators",
        price: "From ₹16,129",
        image: "https://rukminim2.flixcart.com/image/240/240/xif0q/refrigerator-new/s/q/i/-original-imahf8wv9j335gee.jpeg?q=60"
    },
    {
        id: 3,
        name: "Semi Automatic Washing Machine",
        price: "Buy Now",
        image: "https://rukminim2.flixcart.com/image/240/240/xif0q/washing-machine-new/v/8/l/-original-imahf5wf99xxavtt.jpeg?q=60"
    },
    {
        id: 4,
        name: "Front Load Washing Machine",
        price: "Buy Now",
        image: "https://rukminim2.flixcart.com/image/240/240/xif0q/washing-machine-new/n/g/y/-original-imah2d6gj2butauy.jpeg?q=60"
    },
    {
        id: 5,
        name: "Sumsung Refrigerators",
        price: "From ₹12,699",
        image: "https://rukminim2.flixcart.com/image/240/240/xif0q/refrigerator-new/a/s/f/-original-imah4c6p6gzzh9bz.jpeg?q=60"
    },
    {
        id: 6,
        name: "Big Washing Machines",
        price: "Buy Now",
        image: "https://rukminim2.flixcart.com/image/240/240/xif0q/washing-machine-new/4/v/d/-original-imahahgehnbzzxed.jpeg?q=60"
    },
    {
        id: 7,
        name: "Energy Efficienty Refrigerators",
        price: "From ₹14,590",
        image: "https://rukminim2.flixcart.com/image/240/240/xif0q/refrigerator-new/r/h/m/-original-imahavwahrwqrffg.jpeg?q=60"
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

const ProductCard11 = () => {
    return (
        <div className='h-auto  flex flex-col  bg-white '>
            <h1 className='text-2xl font-bold  p-5'>Top Deals on TVs & Appliances</h1>
            <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5'>
                {product.map((item) => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </div>
        </div>
    )
}

export default ProductCard11