// import React from 'react'
import Header from "../components/Header";
import { MdDeleteForever } from "react-icons/md";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  emptyCart,
  increment,
  removeItemFromCart,
} from "../redux/slice/cartSlice";

function Cart() {
  const userCart = useSelector((state) => state.cartReducer);
  console.log(userCart);

  const dispatch = useDispatch();

  const totalAmount = userCart?.reduce((total, product) => {
    return total + product.totalPrice;
  }, 0);

  const handleDecrement = (product) => {
    if (product.quantity > 1) {
      dispatch(decrement(product?.id));
    } else {
      dispatch(removeItemFromCart(product?.id));
    }
  };

  const handleCheckout = () => {
    alert("Order Placed Successfully!");
    dispatch(emptyCart());
  };

  return (
    <>
      <Header />
      {userCart?.length > 0 ? (
        <div className="container mt-5">
          <h1 className="mt-5">Cart Summary</h1>
          <div className="row mt-4">
            <div className="col-7 rounded shadow-lg">
              <table className="table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Image</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {userCart?.map((product, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{product?.title}</td>
                      <td>
                        <img width={"50px"} src={product?.thumbnail} alt="" />
                      </td>
                      <td className="d-flex align-items-center gap-2">
                        <span
                          onClick={() => handleDecrement(product)}
                          className="btn btn-outline-dark"
                        >
                          -
                        </span>{" "}
                        <span className="bg-dark rounded text-white py-2 px-3">
                          {product?.quantity}
                        </span>{" "}
                        <span
                          onClick={() => dispatch(increment(product?.id))}
                          className="btn btn-outline-dark"
                        >
                          +
                        </span>
                      </td>
                      <td> $ {product?.totalPrice}</td>
                      <td>
                        <MdDeleteForever
                          onClick={() =>
                            dispatch(removeItemFromCart(product?.id))
                          }
                          className="fs-3 text-danger"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-3 d-flex justify-content-end gap-4">
                <div
                  onClick={() => dispatch(emptyCart())}
                  className="btn btn-outline-danger"
                >
                  Empty Cart
                </div>
                <Link to={"/"} className="btn btn-outline-success">
                  Shop More
                </Link>
              </div>
            </div>
            <div className="col-1"></div>
            <div className="col-4 shadow-lg rounded p-3">
              <h2>
                Total No:of Products :{" "}
                <span className="text-success">{userCart?.length}</span>
              </h2>
              <h2>
                Total Amount :{" "}
                <span className="text-success">₹ {totalAmount}</span>
              </h2>
              <hr />
              <button
                onClick={handleCheckout}
                style={{ width: "100%" }}
                className="btn btn-success "
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="container text-center mt-5">
          <h2 className="fw-bold text-danger">Your Cart Is Empty...!</h2>
          <Link to={"/"} className="btn btn-success mt-3">
            Shop Now
          </Link>
        </div>
      )}
    </>
  );
}

export default Cart;
