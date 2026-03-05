import React from 'react'
import img from '../img/Vector.png'
function Header() {
  return (
    <header className="flex flew-row w-100% h-20.75px bg-white ">
      <div className='justify-between'>
        <div>
           <nav className='flex flex-row items-centre gap-20'>
            <img src={img} alt="" />
            <a href="">JEWELRY</a>
            <a href="">NEW RELEASES</a>
            <a href="">GIFTS</a>
           </nav>

        </div>
        <h1></h1>
        <div></div>
      </div>
    </header>
  );
}

export default Header
