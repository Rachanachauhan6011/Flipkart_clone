import React from 'react'
const sections = [
    {
        heading: "Best Value Deals on Fashion",
        categories: [
            { title: "Wrist Watches",offer:"Min. 90% Off",  image: "https://rukminim2.flixcart.com/image/420/420/xif0q/smartwatch/p/f/x/43-t10-ultra2-large-diaplay-2-19-blutooth-calling-smartwatch-original-imahyzdk3vwev6br.jpeg?q=60" },
            { title: "Men's T-Shirts",offer:"Min. 50% Off",  image: "https://rukminim2.flixcart.com/image/420/420/xif0q/t-shirt/q/3/i/s-prnt-236-atigiano-original-imahay8vgkub8wke.jpeg?q=60" },
            { title: "Men's Slippers",offer:"Min. 70% Off",  image: "https://rukminim2.flixcart.com/image/420/420/xif0q/slipper-flip-flop/u/4/q/6-slp-1103-tan-brwn-bruton-brown-original-imaherhxzgzhvm2q.jpeg?q=60" },
            { title: "Wrist Watchs",offer:"Min. 90% Off",  image: "https://rukminim2.flixcart.com/image/420/420/xif0q/trouser/b/e/g/28-multicolor-msrathoreenterprises-original-imah3dt2z8zyfsf9.jpeg?q=60" }
        ],
    },

    {
        heading: "Fashion Top's Deals",
        categories: [
            { title: "Casual Shirts ",offer:"Min. 50% Off", image: "https://rukminim1.flixcart.com/image/420/420/xif0q/shirt/d/u/n/2xl-met-shirt1408-metronaut-original-imah8psherbkjfk9.jpeg?q=60" },
            { title: "Kid's Ethnic Sets",offer:"Min. 50% Off",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/kids-ethnic-set/m/k/k/13-14-years-k-60-curly-tales-original-imahf9qng6qgdrmz.jpeg?q=60" },
            { title: "Casual Shirts",offer:"Min. 50% Off",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/shirt/e/k/c/l-combo-st-black-white-combraided-original-imahauh2xbyycxvg.jpeg?q=60" },
            { title: "Women's Sarees",offer:"Special Offer",  image: "https://rukminim1.flixcart.com/image/420/420/xif0q/sari/m/h/4/free-wine-hot-nitya-creation-semi-stitched-original-imahf2g6dgf6ayvg.jpeg?q=60" }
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


export default function ProductCard6(){
    return (
       < div className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-gray-100 '>
        {sections.map((section, i) =>(
            <CategorySection key = {i} {...section}/>
        ))}
        <div>
            <img src="https://rukminim1.flixcart.com/www/1060/1460/promos/26/09/2023/6c3c5fe2-c236-4fa2-8d97-595e1e01da01.jpg?q=60" alt="" className='h-180 w-full' />
        </div>
        </div>
    )
}

