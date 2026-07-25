import { useEffect, useState } from "react";
function Home({cart, setCart}) {
    const [books, setBooks] = useState([]);
    function addToCart(book){
        const existing = cart.find(
            item => item._id === book._id
        );
        if(existing){
            const upd = cart.map(
                item => (item._id === book._id) ? { ...item, quantity : item.quantity + 1} : item
            );

            setCart(upd);
        }
        else{
            setCart([
                ...cart,
                {
                    ...book,
                    quantity : 1
                }
            ]);
        }
    }
    useEffect(() => {
        async function fetchBooks() {
            const response = await fetch("https://book-store-backend-sdg5.onrender.com/books");
            const data = await response.json();
            setBooks(data);
            
        }
        fetchBooks();
    }, []);
    return (
        <div>
            <h1 className="heading" style={{color:"white"}}>Welcome to Aryan's Book store</h1>
            <div className="book-grid">
            {books.map((book) => {
                return(
                    <div className="book-card" key={book._id}>
                        <img src={book.imageUrl} alt={book.title} />
                        <h3>{book.title}</h3>
                        <p>₹ {book.price}</p>
                        
                        <button onClick={()=>addToCart(book)}>Add to Cart</button>
                    </div>
                );
            })
            }
            </div>
        </div>
    );
}
export default Home;