import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';


import './App.css'

function App() {
  
const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="price-checker" element={<PriceChecker />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

const Layout = () => (
  <>
    <nav>
      <Link to="/">Home</Link> | <Link to="/price-checker">Price Checker</Link>
    </nav>
    <Outlet /> {}
  </>
);

  
}

export default App
