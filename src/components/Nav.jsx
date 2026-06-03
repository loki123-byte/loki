import React from 'react'

const Nav = () => {
  return (
   <>
   <nav className="flex px-5 py-10 items-center justify-between bg-emerald-950">
    <h1 className ="text-2xl">shreyians</h1>
    <div className="flex gap-10 px-5 py-8 items-center">
        <h4 className ="text-xl" >home</h4>
         <h4 className ="text-xl"> services</h4>

        <h4 className ="text-xl"> conatct</h4>

        <h4 className ="text-xl"> about us</h4>

    </div>
   </nav>
   </>
  )
}

export default Nav