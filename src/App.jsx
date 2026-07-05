import { useContext } from "react";
import products from "./components/Product";
import { CartContext } from "./context/cartContext";

function App() {
  const { cart, dispatch } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="container">
      <div>
        <h2>Products</h2>

        {products.map((product) => (
          <div className="box" key={product.id}>
            <h3>{product.name}</h3>

            <p>₹{product.price}</p>

            <button
              onClick={() =>
                dispatch({
                  type: "ADD",
                  payload: product,
                })
              }
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>

      <div>
        <h2>Cart</h2>

        {cart.length === 0 && <p>Cart Empty</p>}

        {cart.map((item) => (
          <div className="box" key={item.id}>
            <h4>{item.name}</h4>

            <p>
              Qty : {item.qty}
            </p>

            <p>
              ₹{item.price * item.qty}
            </p>

            <button
              onClick={() =>
                dispatch({
                  type: "REMOVE",
                  payload: item.id,
                })
              }
            >
              Remove
            </button>
          </div>
        ))}

        <h3>Total : ₹{total}</h3>

        <button
          onClick={() => alert("Order Placed Successfully")}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}

export default App;