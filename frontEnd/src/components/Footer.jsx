import React from 'react'
import { Facebook, Twitter, Youtube, Instagram } from 'lucide-react'

const Footer = () => {
    return (
        <footer className='bg-black text-white pl-10 p-4 mt-4'>
            <div className=' w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4 mt-6'>
                <div>
                    <h3 className=' mb-4 text-gray-500'>ABOUT</h3>
                    <ul className='space-y-2 text-sm'>
                        <li className='text-xs font-bold hover:underline'>Contact Us</li>
                        <li className='text-xs font-bold hover:underline'>About Us</li>
                        <li className='text-xs font-bold hover:underline'>Careers</li>
                        <li className='text-xs font-bold hover:underline'>FlipKart Stories</li>
                        <li className='text-xs font-bold hover:underline'>Press</li>
                        <li className='text-xs font-bold hover:underline'>Corporate Information</li>
                    </ul>
                </div>
                <div>
                    <h3 className='mb-4 text-gray-500'>GROUP COMPANIES</h3>
                    <ul className='space-y-2 text-sm'>
                        <li className='text-xs font-bold hover:underline' >Myntra</li>
                        <li className='text-xs font-bold hover:underline' >Cleartrip</li>
                        <li className='text-xs font-bold hover:underline' >Shopsy</li>

                    </ul>
                </div>
                <div>
                    <h3 className=' mb-4 text-gray-500'>HELP</h3>
                    <ul className='space-y-2 text-sm'>
                        <li className='text-xs font-bold hover:underline' >Payments</li>
                        <li className='text-xs font-bold hover:underline' >Shipping</li>
                        <li className='text-xs font-bold hover:underline' >Cancellation & Returns</li>
                        <li className='text-xs font-bold hover:underline' >FAQ</li>
                    </ul>
                </div>
                <div className='border-r-1 border-gray-800'>
                    <h3 className=' mb-4 text-gray-500'>CONSUMER POLICY</h3>
                    <ul className='space-y-2 text-sm'>
                        <li className='text-xs font-bold hover:underline'>Cancellation & Return</li>
                        <li className='text-xs font-bold hover:underline'>Terms of Use</li>
                        <li className='text-xs font-bold hover:underline'>Security</li>
                        <li className='text-xs font-bold hover:underline'>Privacy</li>
                        <li className='text-xs font-bold hover:underline'>Sitemap</li>
                        <li className='text-xs font-bold hover:underline'>Grievances Redressal</li>
                        <li className='text-xs font-bold hover:underline'>EPR Compliance</li>
                    </ul>
                </div>
                <div>
                    <h3 className='mb-4 text-gray-500'>Mail Us:</h3>
                    <p className='text-xs'>Flipkart Internet Private Limited, </p>
                    <p className='text-xs'> Buildings Alyssa, Begonia &amp; </p>
                    <p className='text-xs'> Clove Embassy Tech Village, </p>
                    <p className='text-xs'> Outer Ring Road, Devarabeesanahalli Village, </p>
                    <p className='text-xs'> Bengaluru, 560103, </p>
                    <p className='text-xs'> Karnataka, India</p>
                    <div className='pt-5 text-gray-600 text-sm'>Social:
                        <div className='flex space-x-2 pt-2'>
                            <span className=''><Facebook /></span>
                            <span><Twitter /></span>
                            <span><Youtube /></span>
                            <span><Instagram /></span>
                        </div>


                    </div>
                </div>
                <div>
                    <h3 className='mb-4 text-gray-500'>Registered Office Address:</h3>
                    <p className='text-xs'>Flipkart Internet Private Limited, </p>
                    <p className='text-xs'> Buildings Alyssa, Begonia &amp; </p>
                    <p className='text-xs'> Outer Ring Road, Devarabeesanahalli Village, </p>
                    <p className='text-xs'> Bengaluru, 560103, </p>
                    <p className='text-xs'> Karnataka, India </p>
                    <p className='text-xs'> CIN : U51109KA2012PTC066107 </p>
                    <p className='text-xs'> Telephone: <a href="#" className='text-blue-600'>044-45614700</a> / <a href="#" className='text-blue-600'>044-67415800</a></p>
                </div>
            </div>
            <div className='border-t border-gray-800 pt-4 mb-5 text-gray-400 text-sm '>
                <div className='flex flex-col md:flex-row md:justify-between md:items-center space-y-2 md:space-y-0'>
                    <p className='flex gap-3'><img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/sell-image-9de8ef.svg" alt="" />Become a seller</p>
                    <p className='flex gap-3'><img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/advertise-image-866c0b.svg" alt="" />Advertise</p>
                    <p className='flex gap-3'><img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/gift-cards-image-d7ff24.svg" alt="" />Gift Card</p>
                    <p className='flex gap-3'><img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/help-centre-image-c4ace8.svg" alt="" />Help Center</p>
                   <span >© 2007-2025<span>Flipkart.com</span></span>
                   <span className='flex gap-2'>
                    <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/payment-method-c454fb.svg" alt="" />
              
                   </span>
                </div>

            </div>

        </footer>
    )
}

export default Footer