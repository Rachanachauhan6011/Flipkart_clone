import React from 'react'

const product = [
    {
        id: 1,
        name: "SweatShirts, Hoodies & MOre",
        price: "From ₹249",
        image: "https://rukminim2.flixcart.com/image/240/240/k2z1t3k0/jacket/z/v/x/m-9298233-mast-harbour-original-imafm78vbfvdzph7.jpeg?q=60"
    },
    {
        id: 2,
        name: "U.S. Polo Assn. Shoes",
        price: "Min. 40% Off",
        image: "https://rukminim2.flixcart.com/image/240/240/kb9ou4w0/shoe/j/g/6/11391306-40-u-s-polo-assn-white-original-imafsnetwnyzu8x2.jpeg?q=60"
    },
    {
        id: 3,
        name: "Bags, Trolleys & Luggage",
        price: "Up to 50% Off",
        image: "https://rukminim2.flixcart.com/flap/240/240/image/f1ffa6330a602013.jpeg?q=60"
    },
    {
        id: 4,
        name: "Nivia, Van Heusen ",
        price: "UP to 60% Off",
        image: "https://rukminim2.flixcart.com/image/240/240/jvmpci80/track-pant/g/w/j/s-7224489-hrx-by-hrithik-roshan-original-imafghfrgedw3zq8.jpeg?q=60"
    },
    {
        id: 5,
        name: "Ketch, Mast & More",
        price: "From ₹399",
        image: "https://rukminim2.flixcart.com/image/240/240/kylvr0w0/shirt/u/p/t/m-1596-fs-maple-killer-original-imagasvf8qupbpuz.jpeg?q=60"
    },
    {
        id: 6,
        name: "Crazy Deals on HandBags",
        price: "Up to 60% Off",
        image: "https://rukminim2.flixcart.com/image/240/240/j2w6jrk0/hand-messenger-bag/d/2/u/hpbv468022k3-hpbv468022k3-satchel-lavie-original-imaeu56n9vmgwhnk.jpeg?q=60"
    },
    {
        id: 7,
        name: "Being Human, Ruf & More",
        price: "From ₹299",
        image: "https://rukminim2.flixcart.com/image/240/240/ktyp8cw0/t-shirt/a/y/n/s-14806378-mast-harbour-original-imag76r6ba6kgj8f.jpeg?q=60"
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

const ProductCard10 = () => {
    return (
        <div className='h-auto  flex flex-col  bg-white '>
            <h1 className='text-2xl font-bold  p-5'>Pick Your Styles</h1>
            <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5'>
                {product.map((item) => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </div>
        </div>
    )
}

export default ProductCard10