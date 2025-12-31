import About from "./About"
import Home from "./Home"
import Product from "./Product"
import './App.css'

import { Routes, Route, Link, NavLink } from 'react-router-dom'
function App() {
  return (
    <>
      <nav>
        <ul>
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? "click" : "notclick"}>Home Page</NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => isActive ? "click" : "notclick"}>About Page</NavLink>
          </li>
          <li>
            <NavLink to="/product" className={({ isActive }) => isActive ? "click" : "notclick"}>Product Page</NavLink>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/Product" element={<Product />}></Route>
      </Routes>
      <h1>Footer</h1>
      {/* <Home />
      <About></About>
      <Product /> */}
    </>
  )
}

export default App
