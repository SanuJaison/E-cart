import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { useParams } from 'react-router-dom'
import { FaRegStar } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist } from '../redux/slice/wishlistSlice';
import { addToCart } from '../redux/slice/cartSlice';

function ViewProduct() {
    const [product, setProducts] = useState({})
    const { id } = useParams()
    const dispatch = useDispatch()
    const userWishlist = useSelector(state => state.wishlistReducer)
    console.log(id);
    console.log(product);

    // add to wishlist
    const handleAddToWishlist = () => {
        const existingProduct = userWishlist?.find((item) => item.id == product.id)
        if (existingProduct) {
            alert(`Product Already in Wishlist... Add Another!!!`)
        } else {
            dispatch(addToWishlist(product))
        }
    }

    useEffect(() => {
        const allProducts = JSON.parse(sessionStorage.getItem("allProducts"))
        // console.log(allProducts);
        setProducts(allProducts.find((item) => item.id == id))

    }, [id])



    return (
        <>
            <Header />
            <div className='container'>
                <div className="row">
                    <div className="col-6 d-flex justify-content-center flex-column align-items-center">
                        <img width={"500px"} src={product?.thumbnail} alt="product image" />
                        <div className='d-flex gap-5'>
                            <button onClick={handleAddToWishlist} className='btn btn-outline-primary'>Add to Wishlist</button>
                            <button onClick={() => { dispatch(addToCart(product)), alert(`Product Added to Cart`) }} className='btn btn-outline-success'>Add to Cart</button>
                        </div>
                    </div>
                    <div className="col-6 p-3 mt-5">
                        <h1>{product?.title}</h1>
                        <h3 className='text-danger'>₹ {product?.title}</h3>
                        <p><span className='fw-bold'> Brand :</span> {product?.brand}</p>
                        <p><span className='fw-bold'>Category :</span> {product?.category}</p>
                        <p><span className='fw-bold'>Description :</span> {product?.description}</p>
                        <h4 className='mt-3 font-bold'>Client Reviews</h4>
                        {
                            product?.reviews?.map((review, index) => (
                                <div className='rounded shadow p-2 mt-3'>
                                    <p><span className='fw-bold'>{review?.reviewerName} :</span> {review?.comment}</p>
                                    <p className='d-flex align-items-center'><span className='fw-bold me-2'>Rating : </span> {review?.rating} <FaRegStar className='text-warning ms-1' /> </p>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </>
    )
}

export default ViewProduct