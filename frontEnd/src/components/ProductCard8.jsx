import React from 'react'

const product = [
    {
        id: 1,
        name: "Apple iPad",
        price: "Shop Now",
        image: "https://rukminim1.flixcart.com/image/240/240/xif0q/tablet/r/k/q/-original-imahayyde8ugshtm.jpeg?q=60"
    },
    {
        id: 2,
        name: "Perfumes & More",
        price: "Min. 50% Off",
        image: "https://rukminim1.flixcart.com/image/240/240/xif0q/perfume/a/k/i/100-mystic-bloom-perfume-for-women-floral-musky-notes-long-original-imahbyjrakcvmgqh.jpeg?q=60"
    },
    {
        id: 3,
        name: "Allen Solly",
        price: "Min. 40% Off",
        image: "https://rukminim1.flixcart.com/image/240/240/xif0q/sandal/w/l/0/-original-imaggcb2jp2a7dzk.jpeg?q=60"
    },
    {
        id: 4,
        name: "Intax Cameras",
        price: "From ₹3,790",
        image: "https://rukminim1.flixcart.com/image/240/240/kp2y2kw0/instant-camera/3/z/r/treasure-box-mini-11-instax-mini-11-fujifilm-original-imag3efzmkzvretx.jpeg?q=60"
    },
    {
        id: 5,
        name: "Chocolates",
        price: "Up to 70% Off",
        image: "https://rukminim1.flixcart.com/image/240/240/xif0q/chocolate/v/5/h/150-rakhi-chocolate-gift-pack-for-sister-with-roli-chawal-and-original-imahd9zyaamfwygd.jpeg?q=60"
    },
    {
        id: 6,
        name: "Bata, Khadim's Shoes",
        price: "Under ₹499",
        image: "https://rukminim1.flixcart.com/fk-p-flap/240/240/image/345cef25f4179b5c.jpg?q=60"
    },
    {
        id: 7,
        name: "Camera Bages",
        price: "Min. 50% Off",
        image: "https://rukminim1.flixcart.com/image/240/240/xif0q/camera-bag/shoulder-bag/8/x/0/dslr-slr-camera-lens-shoulder-printed-backpack-bnp-0197p-2-red-original-imahf35ffhhzymz2.jpeg?q=60"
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

const ProductCard8 = () => {
    return (
        <div className='h-auto  flex flex-col  bg-white '>
            <h1 className='text-2xl font-bold  p-5'>Tops Deals</h1>
            <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5'>
                {product.map((item) => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </div>
        </div>
    )
}

export default ProductCard8