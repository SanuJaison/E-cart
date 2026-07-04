// import React from 'react'
import Header from "../components/Header";
import Card from "react-bootstrap/Card";
import { FaHeartCircleMinus } from "react-icons/fa6";
import { FaCartPlus } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { removeFromWishlist } from "../redux/slice/wishlistSlice";
import { addToCart } from "../redux/slice/cartSlice";

function Wishlist() {
  const userWishlist = useSelector((state) => state.wishlistReducer);
  const dispatch = useDispatch();
  console.log(userWishlist);

  return (
    <>
      <Header />
      <div className="mt-4">
        <h3 className="text-center fw-bold">My Wishlist</h3>
        <div className="row container-fluid my-5">
          {userWishlist?.length > 0 ? (
            userWishlist?.map((product, index) => (
              <div className="col-3 px-3">
                <Card style={{ width: "100%" }}>
                  <Card.Img variant="top" src={product?.thumbnail} />
                  <Card.Body className="">
                    <Card.Title className="text-center">
                      {product?.title}
                    </Card.Title>
                    <div className="d-flex justify-content-evenly mt-4 mb-2">
                      <FaHeartCircleMinus
                        onClick={() =>
                          dispatch(removeFromWishlist(product?.id))
                        }
                        className="fs-4 text-danger"
                      />
                      <FaCartPlus
                        onClick={() => dispatch(addToCart(product))}
                        className="fs-4 text-success  "
                      />
                    </div>
                  </Card.Body>
                </Card>
              </div>
            ))
          ) : (
            <h3 className="text-center fw-bold">Your Wishlist Is Empty...!</h3>
          )}
        </div>
      </div>
    </>
  );
}

export default Wishlist;
