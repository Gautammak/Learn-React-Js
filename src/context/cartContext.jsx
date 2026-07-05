import { createContext, useReducer, useEffect } from "react";

export const CartContext = createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      const item = state.find((p) => p.id === action.payload.id);

      if (item) {
        return state.map((p) =>
          p.id === action.payload.id
            ? { ...p, qty: p.qty + 1 }
            : p
        );
      }

      return [...state, { ...action.payload, qty: 1 }];

    case "REMOVE":
      return state.filter((p) => p.id !== action.payload);

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const savedCart =
    JSON.parse(localStorage.getItem("cart")) || [];

  const [cart, dispatch] = useReducer(
    reducer,
    savedCart
  );

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  return (
    <CartContext.Provider
      value={{ cart, dispatch }}
    >
      {children}
    </CartContext.Provider>
  );
};