import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <header>
        <nav>
            <Link href="/" className='logo'>
            <Image src="/icons/logo.png" alt='logo' width={24} height={24}/>
             <p className='text-white'>DevEvent</p>

            </Link>

            <ul>
                <Link href="/events">Events</Link>
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
            </ul>
        </nav>
    </header>
  )
}

export default Navbar