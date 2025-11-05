import React, { useEffect } from 'react'
import { toast } from 'react-toastify'
import { ToastContainer, toast } from 'react-toastify';


function Home() {
  const[oldUsername,setOldUsername]=useState(localStorage.getItem("Username"))
  useEffect(()=>{
    toast.success("Welcome "+oldUsername)
  },[])
  return (
    <div>Home Page</div>
  )
}

export default Home