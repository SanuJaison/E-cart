import React, { useEffect } from 'react'
import Header from '../components/Header'
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from 'react-redux';
import { getAllProducts } from '../redux/slice/productsSlice';
import { Link } from 'react-router-dom';



function Home() {
  const dispatch = useDispatch()
  const { loading, allProducts, error } = useSelector(state => state.productsReducer)
  console.log("Loading : ", loading);
  console.log("Products : ", allProducts);
  console.log("Error : ", error);



  useEffect(() => {
    dispatch(getAllProducts())
  }, [])

  return (
    <>
      <Header />
      {
        loading ?
          <div className='text-center fw-bolder fs-3'>Loading...</div>
          :
          <div className='row container-fluid my-5'>
            {
              allProducts?.map((product, index) => (
                <div key={index} className="col-3 px-3 mt-3">
                  <Card style={{ width: '100%' }}>
                    <Card.Img variant="top" src={product?.thumbnail} />
                    <Card.Body className=''>
                      <Card.Title className='text-center'>{product?.title}</Card.Title>
                      <div className='d-flex justify-content-center'>
                        <Link to={`/view/${product?.id}`} className='btn btn-outline-success'>View More...</Link>
                      </div>
                    </Card.Body>
                  </Card>
                </div>
              ))
            }
          </div>
      }
    </>
  )
}

export default Home