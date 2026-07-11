function Cart({ cart }) {
  const total = cart.reduce((sum, item) => {
    return sum + (item.price*item.quantity);
  }, 0)
  if(cart.length===0){
    return (
      <div className="cart-container" style={{color:"white"}}>
        <h2>Cart is Empty</h2>
        <h3>click on Add to Cart button to add books in cart</h3>
      </div>
    );
  }
  return (
    <div className="cart-container">
      <h1  style={{color:"white"}}>
        Books Chosen by You
      </h1>
      {
        cart.map((item) => (
          <div className="cart-item" key={item._id}>
            <h3>{item.title}</h3>
            <p>Price: ₹{item.price}</p>
            <p>Quntity: {item.quantity}</p>
            <p>
              Amount: ₹{item.price * item.quantity}
            </p>

          </div>
        ))
      }
      <h2 className="total">Total Amount : ₹{total}</h2>
    </div>
  )
  // // total price
  // const total = cart.reduce((sum, item) => {
  //   return sum + item.price * item.quantity;
  // }, 0);

  // return (
  //   <div style={{ padding: "20px" }}>
      
  //     <h1>🛒 Your Cart</h1>

  //     {/* EMPTY CART */}
  //     {cart.length === 0 ? (
  //       <h3>Your cart is empty</h3>
  //     ) : (
  //       <>
  //         {/* CART ITEMS */}
  //         {cart.map((item) => (
  //           <div
  //             key={item._id}
  //             style={{
  //               display: "flex",
  //               alignItems: "center",
  //               gap: "15px",
  //               borderBottom: "1px solid #ddd",
  //               padding: "10px 0"
  //             }}
  //           >

  //             {/* IMAGE */}
  //             <img
  //               src={item.imageUrl}
  //               alt={item.title}
  //               style={{
  //                 width: "70px",
  //                 height: "90px",
  //                 objectFit: "cover",
  //                 borderRadius: "5px"
  //               }}
  //             />

  //             {/* DETAILS */}
  //             <div>
  //               <h3>{item.title}</h3>
  //               <p>Price: ₹{item.price}</p>
  //               <p>Quantity: {item.quantity}</p>
  //             </div>

  //             {/* ITEM TOTAL */}
  //             <div style={{ marginLeft: "auto" }}>
  //               <h3>
  //                 ₹{item.price * item.quantity}
  //               </h3>
  //             </div>

  //           </div>
  //         ))}

  //         {/* TOTAL */}
  //         <hr />

  //         <h2>Total Amount: ₹{total}</h2>
  //       </>
  //     )}
  //   </div>
  // );
}

export default Cart;