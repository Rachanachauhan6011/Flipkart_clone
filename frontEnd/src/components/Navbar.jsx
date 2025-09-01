import React from 'react'

const Navbar = () => {
  return (
    <div >
      <div className='flex justify-center items-center  '>
        <ul className=' items-center justify-center font-semibold grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9  '>
          <li className='px-2'><img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/a22a213ca6221b65.png?q=100" alt="" /><a href="#">Minutes</a></li>
          <li className='px-2'><img src="https://rukminim2.flixcart.com/fk-p-flap/128/128/image/5f2ee7f883cdb774.png?q=100" alt="" /><a href="#">Mobiles & Tablets</a></li>
          <li className='px-2'><img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/ff559cb9d803d424.png?q=100" alt="" /><a href="#">Fashions</a></li>
          <li className='px-2 '><img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/af646c36d74c4be9.png?q=100" alt="" /><a href="#">Electronics</a></li>
          <li className='px-2'><img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/1788f177649e6991.png?q=100" alt="" /><a href="#">Home &amp; Furniture</a></li>
          <li className='px-2'><img src="https://rukminim2.flixcart.com/fk-p-flap/128/128/image/e90944802d996756.jpg?q=100" alt="" /><a href="#">TV & Appliances</a></li>
          <li className='px-2'><img src="https://rukminim2.flixcart.com/fk-p-flap/128/128/image/3c647c2e0d937dc5.png?q=100" alt="" /><a href="#">Flight Bookings</a></li>
          <li className='px-2'><img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/b3020c99672953b9.png?q=100" alt="" /><a href="#">Beauty, Food..</a></li>
          <li className='px-2'><img src="https://rukminim2.flixcart.com/fk-p-flap/128/128/image/e730a834ad950bae.png?q=100" alt="" /><a href="#">Grocery</a></li>
        </ul>
      </div>
    </div>
 
  )
}

export default Navbar