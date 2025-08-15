import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Shop() {
  const products = [
    {
      id: 1,
      name: "Modern Sofa",
      price: 2500,
      image: "https://picsum.photos/id/1062/500/300"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 1200,
      image: "https://picsum.photos/id/1070/500/300"
    },
    {
      id: 3,
      name: "Wireless Headphones",
      price: 800,
      image: "https://picsum.photos/id/180/500/300"
    },
    {
      id: 4,
      name: "Makeup Kit",
      price: 600,
      image: "https://picsum.photos/id/292/500/300"
    },
    {
      id: 5,
      name: "Dining Table",
      price: 3500,
      image: "https://picsum.photos/id/1080/500/300"
    },
    {
      id: 6,
      name: "Stylish Lamp",
      price: 450,
      image: "https://picsum.photos/id/30/500/300"
    }
  ];

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5 fw-bold">🛍 Shop Our Products</h2>
      <div className="row g-4">
        {products.map(product => (
          <div className="col-md-4 col-lg-3" key={product.id}>
            <div className="card shadow-sm h-100">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{product.name}</h5>
                <p className="card-text text-muted">Price: {product.price} EGP</p>
                <button className="btn btn-primary mt-auto">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
