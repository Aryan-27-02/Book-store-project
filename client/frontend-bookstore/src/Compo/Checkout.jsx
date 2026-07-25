import {useState} from "react";
import { useNavigate } from "react-router-dom";

function Checkout({cart, setCart}){
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    
    const navigate = useNavigate();
    const [showpopup, setShoepopup] = useState(false);



    const totalamount = cart.reduce((sum, item) => {
        return sum + (item.price*item.quantity);
    }, 0);
    async function helper() {
        const datainfo = {
            name,
            phone,
            email,
            address,
            books : cart,
            totalamount
        };
        
        const response = await fetch("https://book-store-backend-sdg5.onrender.com/orders", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(datainfo)
            
        });
        const result = await response.json();
        if(response.ok){
            setShoepopup(true);
        }
        
    }
    if(cart.length===0){
        return (
            <div className="checkout-container">
                <h1 style={{color:"white"}}>Please add books to Cart then place order</h1>
            </div>
        )
    }
    else{
        return (
            <>
                <div className="checkout-container">
                    <h1 style={{color:"white"}}>Checkout</h1>
                    <input type="text" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)}></input>
                    <br /> <br />
                    <div className="phone-box"><span style={{color:"white"}}>+91 </span>
                    <input type="text" placeholder="Enter Phone" value={phone} onChange={(e)=> setPhone(e.target.value)}></input></div>  
                    <br /> 
                    <input type="text" placeholder="Enter Email" value={email} onChange={(e)=>setEmail(e.target.value)}></input>
                    <br /><br />
                    <input type="text" placeholder="Enter Address" value={address} onChange={(e) => setAddress(e.target.value)}></input>    
                    <br /><br />
                    <h2>Total Amount: ₹{totalamount}</h2>
                    <button onClick={helper}>Place Order</button>
                </div>
                
                {showpopup && (
                    <div className="popup-over">
                        <div className="popup-box">
                            <h2>Order Placed Successfully</h2>
                            <p>
                                Your order has been confirmed.
                                A confirmation email has been sent.
                            </p>
                            <button onClick={()=> {
                                setCart([]);
                                navigate("/");
                            }}>Continue Shoapping</button>
                        </div>
                    </div>
                )}
            </> 
            
        )
    }
}
export default Checkout;