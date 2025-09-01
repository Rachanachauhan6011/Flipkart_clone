import React from 'react'
const sections = [
    {
        heading: "Ganesh Chaturthi Specials",
        categories: [
            { title: "Casual Shirts",offer:"Min. 50% Off",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/shirt/u/r/z/3xl-met-veb-formal-wine-s-jadouncreation-original-imah5bzpmfgetbbb.jpeg?q=60" },
            { title: "Women's Sarees",offer:"Special offer",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/sari/h/n/r/free-dark-yellow-ranilace-labheshwari-unstitched-original-imahajjezc6ny4tx.jpeg?q=60" },
            { title: "Men's Slippers",offer:"Min. 70% Off",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/slipper-flip-flop/w/c/s/8-rff122-red-tape-beige-original-imah3qysfakmypya.jpeg?q=60" },
            { title: "Wrist Watchs",offer:"Min. 90% Off",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/watch/i/u/j/1-1221-rls-boys-girls-original-imahcz7jq4j3eeqk.jpeg?q=60" }
        ],
    },

    {
        heading: "Make your home Stylish",
        categories: [
            { title: "Hammock Swings",offer:"Min. 50% Off", image: "https://rukminim1.flixcart.com/image/420/420/xif0q/bouncer/j/b/c/cotton-swing-for-kids-baby-s-children-folding-and-washable-1-original-imagh8evru6wsd5j.jpeg?q=60" },
            { title: "Shoes Rock",offer:"Min. 50% Off",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/shoe-rack/t/i/c/28-60-1-2-4-layer-copy-sky-blue-attache-sky-blue-81-original-imahfbuzsjpzatvv.jpeg?q=60" },
            { title: "Home Temple",offer:"Min. 50% Off",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/home-temple/s/x/d/t1white-hoodwin-original-imah99vgphekyteg.jpeg?q=60" },
            { title: "Portable LapTop Tables",offer:"Min. 50% Off",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/shopsy-portable-laptop-table/6/r/t/mfb-melamine-fiberboard-brown-foldable-laptop-table-with-cup-original-imaheswfk7pmeub3.jpeg?q=60" }
        ],
    },

    {
        heading: "Home Decore & Furnishings",
        categories: [
            { title: "Wall Clocks",offer:"Min. 50% Off",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/wall-clock/r/o/b/handpainted-peacock-wall-clock-32-5-wc-331-analog-divinecrafts-original-imahbzdadxeahpj5.jpeg?q=60" },
            { title: "Choppera & Slicers",offer:"Min. 50% Off",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/chopper/o/e/w/khodal-push-chopper-hand-push-chopper-950-ml-with-4-stainless-original-imahfazcnkqusebv.jpeg?q=60" },
            { title: "Kitchen Racks",offer:"Min. 50% Off",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/kitchen-rack/m/r/w/b-c-s-r-1-blute-original-imah7f3vfwgk9h3x.jpeg?q=60" },
            { title: "Water Bottles & Flasks",offer:"Min. 50% Off",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/bottle/t/i/0/-original-imahezf8va322wa7.jpeg?q=60" }
        ],
    },
];
function CategoryCard({ title, offer, image }) {
    return (
        <div className='items-center cursor-pointer border border-gray-400 rounded-sm'>
            <div className='w-full h-60 rounded overflow-hidden flex items-center justify-center'>
                <img src={image} alt={title} className='object-cover h-full w-auto p-4 hover:scale-105' />
            </div>
            <p className='text-[20px] mt-1 pl-4 font-normal'>{title}</p>
            <p className='text-[20px] text-green-500 font-semibold pl-4'>{offer}</p>
        </div>
    )
}

function CategorySection({ heading, categories }) {
    return (
        <div className='bg-white p-4 shadow rounded-xl flex flex-col justify-between '>
            <div>
                <h2 className='text-[25px] font-semibold mb-3'>{heading}</h2>
                <div className='grid grid-cols-2 gap-3'>
                    {categories.map((cat, i) => (
                        <CategoryCard key={i} {...cat} />
                    ))}
                </div>
            </div>
        </div>
    );

}


export default function ProductCard4(){
    return (
       < div className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-gray-100 '>
        {sections.map((section, i) =>(
            <CategorySection key = {i} {...section}/>
        ))}
        </div>
    )
}

