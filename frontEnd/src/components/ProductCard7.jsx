import React from 'react'

const product = [
    {
        id: 1,
        name: "Mattresses",
        price: "From ₹2,990",
        image: "https://rukminim1.flixcart.com/image/240/240/j5ihlzk0/bed-mattress/2/y/c/6-48-75-skbnnldb75x48x06-bonnell-spring-peps-original-imaevnpjqz2mwyrz.jpeg?q=60"
    },
    {
        id: 2,
        name: "Sofa & Sectional",
        price: "From ₹7,999",
        image: "https://rukminim1.flixcart.com/image/240/240/l4d2ljk0/sofa-sectional/x/j/l/left-facing-180-34-aqua-blue-241-3-polyester-80-steffan-l-sheped-original-imagf9zer8ptqhrh.jpeg?q=60"
    },
    {
        id: 3,
        name: "Office Study Chairs",
        price: "From ₹1,890",
        image: "https://rukminim1.flixcart.com/image/240/240/xif0q/office-study-chair/z/t/2/1-teak-sagun-58-42-js-29-beaatho-121-92-original-imagrwgshgp2bhwv.jpeg?q=60"
    },
    {
        id: 4,
        name: "Beds",
        price: "From ₹1,790",
        image: "https://rukminim1.flixcart.com/image/240/240/jm9hfgw0/bed/h/g/g/king-na-rosewood-sheesham-bkwl05nhbs0401d1p-flipkart-perfect-original-imaf97cwhvgnwg95.jpeg?q=60"
    },
    {
        id: 5,
        name: "TV Unites",
        price: "From ₹1,249",
        image: "https://rukminim1.flixcart.com/image/240/240/kb9ou4w0/tv-entertainment-unit/f/x/h/particle-board-za0022wh-barewether-white-with-walnut-original-imafsnnntmvsysap.jpeg?q=60"
    },
    {
        id: 6,
        name: "Sofa Beds",
        price: "From ₹6,099",
        image: "https://rukminim1.flixcart.com/image/240/240/xif0q/sofa-bed/3/q/4/-original-imagm9ckhma9u8a3.jpeg?q=60"
    },
    {
        id: 7,
        name: "Sofa Sets",
        price: "From ₹21,999",
        image: "https://rukminim1.flixcart.com/image/240/240/xif0q/sofa-set/x/o/p/blue-cotton-3-2-1-1-sofa-set-blue-amorini-aqua-blue-original-imagwgmtf5gu4ycc.jpeg?q=60"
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

const ProductCard7 = () => {
    return (
        <div className='h-auto  flex flex-col  bg-white '>
            <h1 className='text-2xl font-bold  p-5'>Furniture Deals</h1>
            <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5'>
                {product.map((item) => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </div>
        </div>
    )
}

export default ProductCard7