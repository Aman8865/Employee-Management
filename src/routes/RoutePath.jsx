import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../components/Hero/Home'
import AboutUs from '../components/aboutUs/AboutUs'
import Register from '../components/register/Register'
import Login from '../components/login/Login'
import AddEmp from '../components/addEmp/AddEmp'
import UpdateEmp from '../components/updateEmp/UpdateEmp'

export default function RoutePath() {
    return (
        <div>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/about-us' element={<AboutUs />} />
                <Route path='/register' element={<Register />} />
                <Route path='/login' element={<Login />} />
                <Route path='/addEmp' element={<AddEmp />} />
                <Route path='/updateEmp' element={<UpdateEmp />} />
            </Routes>
        </div>
    )
}
