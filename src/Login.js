import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './Login.scss'
import img from "./Images/img.jpg"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { ToastContainer, toast } from 'react-toastify';
import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { MdMyLocation } from "react-icons/md";
import "./Home.scss"




function Login() {
  //   var settings = {
  //   dots: true,
  //   infinite: true,
  //   speed: 500,
  //   slidesToShow: 1,
  //   slidesToScroll: 1
  // };
    const[num , setNum] = useState(0)
  // const[sample , setSample] = useState("Hello")
  const handleIncrement = () =>{
    setNum(num + 1)}
    const handleDecrement = () =>{
      setNum(num - 1)
    }
    const handleNext = () =>{
    
      setTimeout(() =>{
                             window.location.href = "/loginpage"
            },3000)
          }
 
  const[username,setUsername]=useState('')
  const[password,setPassword]=usestate(localStorage.getItem(''))
  const[oldUsername,setOldUsername]=useState(localStorage.getItem("Username"))
  const[oldPassword,setOldPassword]=usestate(localStorage.getItem("Password"))
const handleLogin=(e)=>{
  e.preventDefault()
  if(oldUsername===username && oldPassword===password){
    toast.success("Login Successful")
    setTimeout(()=>{
      window.location.href="/homepage"
    },3000)
}else
  toast.error("Login failed")
}
  return (
    <div>
      <div className='nav'>
        <label>Home</label>
        <label>Cart</label>
        <label>Products</label>
        <label>Profile</label>
        <label>Login</label>
      </div>
      return (
    <div>
      <h1>This is Loginpage</h1>
      <h2>{num}</h2>
      {/* <h3>{sample}</h3> */}
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement}>-</button>
      <button onClick={handleNext}>Next</button> 
    <img src={img} alt="img" className='img-fluid'/>
    <h1 className='pg'>Login Page</h1>
    <a href='/home'>
    <button className='hom'>home</button>
    </a>
    <h1>hlo</h1>
    <h1>hlo</h1>
    <h1>hlo</h1>
    <h1>hlo</h1>
    <h1>hlo</h1>
    <h1>hlo</h1>
    <h1>hlo</h1>
    <h1>hlo</h1>
    <h1>hlo</h1>
    <h1>hlo</h1>
    <h1>hlo</h1>
     <Slider {...settings}>
      <div>
        <h3>1</h3>
      </div>
      <div>
        <h3>2</h3>
      </div>
      <div>
        <h3>3</h3>
      </div>
      <div>
        <h3>4</h3>
      </div>
      <div>
        <h3>5</h3>
      </div>
      <div>
        <h3>6</h3>
      </div>
    </Slider>
   </div>
   </div>
  )
}

export default Login
//demo