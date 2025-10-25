
"use client"

import Image from "next/image"

const Explore = () => {
  return (
    <button type="button" id="explore-btn" onClick={()=>console.log("click")}>
      <a href="#events">
        Explore Events
        <Image src="/icons/arrow-down.svg" width={20} height={20} alt="explore"/>
      </a>
    </button>
  )
}

export default Explore