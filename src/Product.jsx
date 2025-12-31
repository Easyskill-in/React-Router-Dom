import React from 'react'
import { Link } from 'react-router-dom'

const Product = () => {
    return (
        <div>
            <h1>This is Product Page</h1>
            <Link to="/About" >About</Link>
        </div>
    )
}

export default Product
