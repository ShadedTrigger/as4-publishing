import React from "react";
import { Routes, Route } from 'react-router-dom'
import Home from './Home.jsx'
import About from './TestPage.jsx'
import Layout from './Layout.jsx'

const MainRouter = () => {
    return (
    <>
        <Layout/>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/TestPage" element={<About />} />
        </Routes>
    </>
    )
}

export default MainRouter