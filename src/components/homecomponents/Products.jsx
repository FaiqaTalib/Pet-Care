import React from 'react'

const Products = () => {
 

  return (
    <section className="products">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">Premium pet care products recommended by veterinarians</p>
        </div>
        <div className="products-grid">
          {products.map((product, index) => (
            <div key={index} className="product-card">
              <div className="product-image">
                <i className={`fas ${product.icon}`}></i>
              </div>
              <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <div className="product-price">{product.price}</div>
                <span className="product-category">{product.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
