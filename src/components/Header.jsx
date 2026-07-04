// import React from 'react'
import { FaOpencart } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { searchProduct } from "../redux/slice/productsSlice";

function Header() {
  const userCart = useSelector((state) => state.cartReducer);
  const cartCount = userCart?.reduce((total, item) => total + item.quantity, 0);
  const userWishlist = useSelector((state) => state.wishlistReducer);

  const dispatch = useDispatch();
  return (
    <>
      <div className="bg-success d-flex justify-content-between py-3">
        <Link
          to={"/"}
          className="d-flex align-items-center ms-5 text-decoration-none"
        >
          <FaOpencart className="text-white fs-3 fw-bolder me-2" />
          <span className="text-white fs-3 fw-bolder">E-Kart</span>
        </Link>
        <div className="d-flex justify-content-evenly me-5 gap-3">
          <input
            onChange={(e) => dispatch(searchProduct(e.target.value))}
            type="text"
            placeholder="Search Products..."
            className="form-control"
          />
          <Link
            to={"/wishlist"}
            className="btn d-flex align-items-center btn-outline-light gap-2"
          >
            {" "}
            <FaRegHeart className="text-danger fs-4" /> Wishlist{" "}
            <span className="bg-white text-dark rounded px-2">
              {userWishlist?.length}
            </span>
          </Link>
          <Link
            to={"/cart"}
            className="btn d-flex align-items-center btn-outline-light gap-2"
          >
            {" "}
            <IoCartOutline className="text-warning fs-3" /> Cart{" "}
            <span className="bg-white text-dark rounded px-2">
              {" "}
              {cartCount}
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Header;
