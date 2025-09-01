import React from 'react'
const sections = [
    {
        heading: "Hair & Skine Care for Monsoon",
        categories: [
            { title: "Face Wash", offer: "Min. 50% Off", image: "https://rukminim2.flixcart.com/image/420/420/xif0q/face-wash/v/z/d/200-ocean-for-men-fights-acne-pimple-brighten-skin-all-skin-original-imah5gh63zgy8ph3.jpeg?q=60"},
            { title: "Moisturizer", offer: "Min. 50% Off", image: "https://rukminim2.flixcart.com/image/420/420/xif0q/shopsy-moisturizer-cream/q/h/p/400-deep-nourish-body-lotion-for-women-men-100-natural-lotion-original-imah6b4t7zrwrxbw.jpeg?q=60"},
            { title: "Hair Serum", offer: "Min. 50% Off", image: "https://rukminim2.flixcart.com/image/420/420/xif0q/hair-serum/t/l/c/100-new-ultra-shine-finish-smooth-hair-serum-oil-zempa-original-imah4rh5gwzabgqf.jpeg?q=60"},
            { title: "Face Pack", offer: "Special Offer", image: "https://rukminim2.flixcart.com/image/420/420/xif0q/face-pack/1/t/h/12-detan-skin-radiance-mask-with-lactic-acid-brazilian-purple-original-imahddskc6jgqcmt.jpeg?q=60"},

        ],
    },
     {
        heading: "Season's Top Picks",
        categories: [
            { title: "Men's T-Shirt", offer: "Min. 50% Off", image: "https://rukminim2.flixcart.com/image/420/420/xif0q/t-shirt/u/i/w/l-64518810-try-this-original-imahdbmndhva7w8q.jpeg?q=60"},
            { title: "Men's Trousers", offer: "Min. 50% Off", image: "https://rukminim2.flixcart.com/image/420/420/xif0q/trouser/d/p/y/32-bi-trouser-combraided-original-imagyytzgzybuynb.jpeg?q=60"},
            { title: "Women's Sarees", offer: "Special Offer", image: "https://rukminim1.flixcart.com/image/420/420/xif0q/sari/p/u/8/free-gold-yellow-saree-hesika-unstitched-original-imahdq2hb9afh42h.jpeg?q=60"},
            { title: "Hair Claw", offer: "Min. 50% Off", image: "https://rukminim1.flixcart.com/image/420/420/xif0q/hair-accessory/u/9/q/4pcs-brown-infinity-hair-claw-clip-t-shape-hair-clutcher-for-original-imaha6b5d9eqfqfr.jpeg?q=60"},

        ],
    },
     {
        heading: "Tranding Gadgets & Appliances",
        categories: [
            { title: "Trimmers",offer:"Min. 50% Off", image: "https://rukminim2.flixcart.com/image/420/420/xif0q/trimmer/1/l/p/1-10-mm-t-blade-hair-clippr-waterproof-trimmer-90-min-stainless-original-imagn9xmrjfzfkyn.jpeg?q=60" },
            { title: "Shavers",offer:"Min. 50% Off",  image: "https://rukminim2.flixcart.com/image/420/420/xif0q/shaver/x/6/2/professional-hair-trimmer-trimmer-60-min-runtime-4-length-shaver-original-imahff6zhmhbh82h.jpeg?q=60" },
            { title: "Keyboards",offer:"Min. 50% Off",  image: "https://rukminim2.flixcart.com/image/420/420/xif0q/touch-keyboard/l/v/c/7-6983-no-preshim-enterprise-4-original-imah7yqghzz9pzj9.jpeg?q=60" },
            { title: "Hair Dryers",offer:"Min. 50% Off",  image: "https://rukminim2.flixcart.com/image/420/420/xif0q/hair-dryer/i/8/l/voluminous-waves-kit-add-body-and-bounce-voluminous-waves-kit-original-imahay4gzzvwzzpt.jpeg?q=60" }
        ],
    },
];

function CategoryCard({ title, offer, image}){
    return (
        <div className= 'items-center cursor-pointer border border-gray-400 rounded-sm'>
            <div className='w-full h-60 rounded overflow-hidden flex items-center justify-center'>
                <img src={image} alt={title} className='object-full h-full w-auto p-4 hover:scale-105' />
            </div>
            <p className='text-[20px] mt-1 pl-4 font-normal'>{offer}</p>
            <p className='text-[20px] pl-4 font-semibold text-green-500'>{title}</p>
        </div>
    )
};

function CategorySection({ heading, categories}){
  return (
      <div className="bg-white p-4 shadow rounded-xl flex flex=col justify-between">
        <div>
            <h2 className='font-semibold mb-3 text-[25px]'>{heading}</h2>
            <div className='grid grid-cols-2 gap-3'>
                {categories.map((cat, i) =>(
                    <CategoryCard key ={i} {...cat}/>
                ))}

            </div>
        </div>
    </div>
  )
}

export default function ProductCard5(){
    return (
        <div className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-gray-100'>
            {sections.map((section, i)=>(
                <CategorySection key = {i} {...section}/>
            ))}
        </div>
    )
}