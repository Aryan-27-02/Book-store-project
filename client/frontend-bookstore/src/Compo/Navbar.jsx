import { Link } from "react-router-dom";
function Navbar({cart}){
    return (
        <div className="navbar">
            <div className="logo">
                Book Store
            </div>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/Cart">Cart: ({cart.length})</Link>
                <Link to="/Checkout">Checkout</Link>
            </div>
        </div>
    )
}
export default Navbar;