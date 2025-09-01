import React from 'react'

const product = [
    {
        id: 1,
        name: "Helmets",
        price: "From ₹690",
        image: "https://rukminim2.flixcart.com/image/240/240/ki3gknk0/helmet/p/4/9/sba-1-cesar-sba-1-cesar-full-face-steelbird-original-imafxyhzwrhqyvcx.jpeg?q=60"
    },
    {
        id: 2,
        name: "Bike Light Bulb",
        price: "From ₹89",
        image: "https://rukminim2.flixcart.com/image/240/240/kmds4nk0/vehicle-indicator-light/c/g/9/set-of-4-bike-front-side-rear-smd-blue-led-light-indicator-turn-original-imagfatnzgzegkmg.jpeg?q=60"
    },
    {
        id: 3,
        name: "Riding Gloves",
        price: "Up to 80% Off",
        image: "https://rukminim2.flixcart.com/image/240/240/kfbfr0w0/arm-sleeve/p/x/3/free-arm-gy-auto-hub-original-imafvsutr6gkvsuf.jpeg?q=60"
    },
    {
        id: 4,
        name: "Bile Body Cover",
        price: "From ₹190",
        image: "https://rukminim2.flixcart.com/image/240/240/jamtevk0/two-wheeler-cover/v/f/4/fksbyellow-apache-rtr-160-flipkart-smartbuy-original-imafy658ggts6rwr.jpeg?q=60"
    },
    {
        id: 5,
        name: "Vehicle washing Cloths",
        price: "From ₹149",
        image: "https://rukminim2.flixcart.com/image/240/240/xif0q/vehicle-washing-cloth/x/s/9/8-cl11779-autosite-original-imaggzzjggnxjz6z.jpeg?q=60"
    },
    {
        id: 6,
        name: "Car light Bulbs",
        price: "Up to 70% Off",
        image: "https://rukminim2.flixcart.com/image/240/240/kw104nk0/vehicle-light-bulb/z/x/m/12-h7-geniune-9000lm-6500k-72-w-led-automotive-headlight-bulbs-original-imag8sqneb7etpg6.jpeg?q=60"
    },
    {
        id: 7,
        name: "Car Body Covers",
        price: "From ₹299",
        image: "https://rukminim2.flixcart.com/image/240/240/l1dwknk0/car-cover/w/g/p/no-volkswagen-polo-white-navy-blue-uk-blue-original-imagcyuepru6tvkj.jpeg?q=60"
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

const ProductCard9 = () => {
    return (
        <div className='h-auto  flex flex-col  bg-white '>
            <h1 className='text-2xl font-bold  p-5'>Books, Toys & MOre</h1>
            <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5'>
                {product.map((item) => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </div>
        </div>
    )
}

export default ProductCard9