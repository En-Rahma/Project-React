import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export  default function  Productsection(){


    const[products,setProducts]=useState([]);
    
    
    
    
    
    useEffect(() => {
      
      
          fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => { setProducts(data.products);});
        }, []);
      
 


const  handelproduct  =  (products)=>{

const exitingCart = JSON.parse(localStorage.getItem("card")) || [];
const founoundproduct = exitingCart.find((item)=> item.id === products.id);


if(founoundproduct){
founoundproduct.quantity += 1;
}else{
exitingCart.push({
  ...products,
  quantity:1
})}
localStorage.setItem("card",JSON.stringify(exitingCart));



}





    return(
<>


 <div className="container mb-5">

<h1  className="text-center ">All Products </h1>




<div className="container mt-4">

      {  products.length === 0 ? (    <p className="text-center text-danger fs-1">  Loading ...  </p>  ) : (


<div className="row">


{ products.map((pro, index)=>(
    
<div className="col-md-4 mb-4" key={pro.id}>
  <div className="card h-100 shadow-sm border-0">
    <img
      src={pro.thumbnail}
      className="card-img-top"
      alt={pro.title}
      style={{ objectFit: "cover", height: "250px" }}
    />
    <div className="card-body d-flex flex-column">
      <h5 className="card-title">{pro.title}</h5>
      <p className="card-text text-truncate">{pro.description}</p>
      <p className="card-text fw-bold text-success">${pro.price}</p>

      {/* Badges Section */}
      <div className="mb-3 d-flex flex-wrap gap-2">
        <span className="badge bg-primary">{pro.brand}</span>
        <span className="badge bg-secondary">{pro.category}</span>
        <span className="badge bg-danger">Rating: {pro.rating}</span>
      </div>

      {/* Buttons */}
      <div className="mt-auto d-flex justify-content-between">
        <Link to={`/productditals/${pro.id}`} className="btn btn-outline-primary btn-sm w-50 me-2">
          Show Details
        </Link>
      <button onClick={()=>{  handelproduct(pro); }}>Add to Cart</button>

      </div>
    </div>
  </div>
</div>


   ))}


</div>
     )}








      
    </div>

</div> 
</>


    )



}