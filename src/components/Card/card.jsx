import { Link } from "react-router-dom"
import  "./card.css"
import { useEffect, useState } from "react";
export default  function Cardproduct(){


const [cartItem, setCartItem] = useState([]);

useEffect(()=>{
  const cart = JSON.parse(localStorage.getItem("card")) || [];
  setCartItem(cart);
},[])


// edit 
  const saveCart = (items) => {
    setCartItem(items); //
    localStorage.setItem("cart", JSON.stringify(items)); 
  };




    const plus = (id) => {
    const updated = cartItem.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    saveCart(updated); 
  };




  const decreaseQty = (id) => {
    const updated = cartItem.map(item =>
      item.id === id ? { ...item, quantity: item.quantity - 1 } : item
    );
    saveCart(updated); 
  };


  
  const removeItem = (id) => {
    const updated = cartItem.filter(item => item.id !== id);
    if (updated.length === 0) {
      localStorage.removeItem("card");
    } else {
      localStorage.setItem("card", JSON.stringify(updated));
    }
    saveCart(updated);
  };




  const total = cartItem.reduce((acc, item) => acc + item.price * item.quantity, 0);




  return (
    <>
      <div className="container-fluid">
        <div className="text-center contentmartttt">
          <h3 className="fs-1 text-white">Shop Cart</h3>
          <div className="text-white">
            <Link className="text-white" to="/">Home</Link> <span> / Shop Cart</span>
          </div>
        </div>
      </div>

      <div className="container mt-5">
        {cartItem.length === 0 ? (
          <p className="text-center">Your cart is empty</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>    
                <th>Price</th>       
                <th>Quantity</th>  
                <th>Subtotal</th>   
                <th></th>            
              </tr>
            </thead>
            <tbody>
              {cartItem.map((item) => (
                <tr key={item.id} className="align-middle">


                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <img src={item.thumbnail} width="50" height="50" className="rounded" />
                      <span>{item.title}</span>
                    </div>
                  </td>

                
                  <td>${item.price}</td>

                  <td>
                    <div className="d-flex align-items-center">
                      <button onClick={() => decreaseQty(item.id)} className="btn btn-sm btn-outline-dark">-</button>

                      <span className="mx-2">{item.quantity}</span>
                      <button onClick={() => plus(item.id)} className="btn btn-sm btn-outline-dark">+</button>
                    </div>
                  </td>

                  <td>${(item.price * item.quantity)}</td>

                  <td>
                    <button onClick={() => removeItem(item.id)} className="btn btn-dark">✕</button>
                  </td>
                </tr>
              ))}

              <tr>
                <td colSpan="3" className="text-end fw-bold">Total:</td>
              <td colSpan="2" className="fw-bold">${total}</td>
              </tr>
            </tbody>
          </table>
        )}


        <Link to="/checkout" className="btn btn-dark">Checkout</Link>
      </div>
    </>
  );

} 

































// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// export default function Cardproduct() {
//   const [cartItems, setCartItems] = useState([]);

//   useEffect(() => {
//     const cart = JSON.parse(localStorage.getItem("cart")) || [];
//     setCartItems(cart); 
//   }, []);

//   const saveCart = (items) => {
//     setCartItems(items); //
//     localStorage.setItem("cart", JSON.stringify(items)); 
//   };

//   const increaseQty = (id) => {
//     const updated = cartItems.map(item =>
//       item.id === id ? { ...item, quantity: item.quantity + 1 } : item
//     );
//     saveCart(updated); 
//   };

//   const decreaseQty = (id) => {
//     const updated = cartItems.map(item =>
//       item.id === id && item.quantity > 1
//         ? { ...item, quantity: item.quantity - 1 } 
//         : item
//     );
//     saveCart(updated); 
//   };

//   const removeItem = (id) => {
//     const updated = cartItems.filter(item => item.id !== id); 
//     saveCart(updated);
//   };

//   const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

//   return (
//     <>
//       <div className="container-fluid">
//         <div className="text-center contentmartttt">
//           <h3 className="fs-1 text-white">Shop Cart</h3>
//           <div className="text-white">
//             <Link className="text-white" to="/">Home</Link> <span> / Shop Cart</span>
//           </div>
//         </div>
//       </div>

//       <div className="container mt-5">
//         {cartItems.length === 0 ? (
//           <p className="text-center">Your cart is empty</p>
//         ) : (
//           <table className="table">
//             <thead>
//               <tr>
//                 <th>Product</th>    
//                 <th>Price</th>       
//                 <th>Quantity</th>  
//                 <th>Subtotal</th>   
//                 <th></th>            
//               </tr>
//             </thead>
//             <tbody>
//               {cartItems.map((item) => (
//                 <tr key={item.id} className="align-middle">
//                   {/* صورة المنتج + الاسم */}
//                   <td>
//                     <div className="d-flex align-items-center gap-2">
//                       <img src={item.thumbnail} width="50" height="50" className="rounded" />
//                       <span>{item.title}</span>
//                     </div>
//                   </td>

//                   {/* سعر المنتج */}
//                   <td>${item.price}</td>

//                   <td>
//                     <div className="d-flex align-items-center">
//                       <button onClick={() => decreaseQty(item.id)} className="btn btn-sm btn-outline-dark">-</button>
//                       <span className="mx-2">{item.quantity}</span>
//                       <button onClick={() => increaseQty(item.id)} className="btn btn-sm btn-outline-dark">+</button>
//                     </div>
//                   </td>

//                   <td>${(item.price * item.quantity).toFixed(2)}</td>

//                   <td>
//                     <button onClick={() => removeItem(item.id)} className="btn btn-dark">✕</button>
//                   </td>
//                 </tr>
//               ))}

//               <tr>
//                 <td colSpan="3" className="text-end fw-bold">Total:</td>
//                 <td colSpan="2" className="fw-bold">${total.toFixed(2)}</td>
//               </tr>
//             </tbody>
//           </table>
//         )}
//       </div>
//     </>
//   );
// }
