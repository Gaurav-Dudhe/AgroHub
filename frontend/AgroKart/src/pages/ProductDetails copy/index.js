import { toast } from 'react-toastify';
import { URL } from "../../config";
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import "./index.css";

const ProductDetails = () => {
    const userId = sessionStorage['id'];
    const { productQty, productId, finalPrice, discount, productPrice, productDescription, productImage, productName } = sessionStorage;
    const [quantity, setQuantity] = useState(1);
    const [feedbackDescription, setFeedbackDescription] = useState("");
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const { role } = sessionStorage;
    const [msg, setMsg] = useState("");

    // Set button text based on stock
    useEffect(() => {
        if (productQty != 0) {
            setMsg("ADD TO CART");
        } else {
            setMsg("Out of Stock");
        }
    }, [productQty]);

    const addtocart = () => {
        const body = {
            productId,
            quantity,
            userId
        };

        const url = `${URL}/agri-mart/cart/addtocart`;
        axios.post(url, body).then(response => {
            const result = response.data;
            if (result.status === "success") {
                toast.success("Product added to cart");
            } else {
                toast.error(result.message || "Failed to add to cart");
            }
        }).catch(err => {
            toast.error("Error adding to cart");
            console.error(err);
        });
    };

    const addComment = () => {
        toast.info(`Feedback submitted: ${feedbackDescription}, Rating: ${rating}`);
        // Add your axios call to submit feedback here
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center align-items-center">
                {/* Left column */}
                <div className="col-md-5">
                    <div className="card shadow-lg border-0 p-4 mb-4" style={{ borderRadius: '18px', background: '#fff' }}>
                        <img
                            src={productId ? `${URL}/agri-mart/products/image/${productId}` : require('../../assets/Logo.png')}
                            alt={productName || 'Product'}
                            className="card-img-top mx-auto d-block"
                            style={{ maxWidth: '350px', maxHeight: '350px', objectFit: 'contain', borderRadius: '12px', background: '#f8f9fa' }}
                            onError={e => { e.target.onerror = null; e.target.src = require('../../assets/Logo.png'); }}
                        />
                        <div className="text-center mt-3">
                            <span className="badge bg-success fs-6 me-2">{discount}% OFF</span>
                            <span className="badge bg-secondary fs-6">{productQty > 0 ? 'In Stock' : 'Out of Stock'}</span>
                        </div>
                    </div>
                </div>

                {/* Right column */}
                <div className="col-md-7">
                    <div className="card shadow-lg border-0 p-4" style={{ borderRadius: '18px', background: '#f6fff8' }}>
                        <h1 className="mb-3 text-center text-primary" style={{ fontWeight: 700 }}>{productName}</h1>
                        <div className="d-flex align-items-center justify-content-center mb-3">
                            <span className="fs-2 fw-bold text-success me-3">₹{finalPrice}</span>
                            <span className="fs-5 text-danger text-decoration-line-through me-3">₹{productPrice}</span>
                        </div>
                        {role !== "customer" && (
                            <div className="mb-3 text-center">
                                <span className="badge bg-info text-dark fs-6">Product ID: {productId}</span>
                            </div>
                        )}
                        <div className="mb-4">
                            <h5 className="fw-bold">Product Description:</h5>
                            <p className="fs-5" style={{ color: '#333' }}>{productDescription}</p>
                        </div>
                        <div className="mb-4 text-center">
                            <span className="badge bg-warning text-dark fs-6 me-2">Quantity: {productQty}</span>
                        </div>
                        {/* Add to Cart button for Customer */}
{role?.toLowerCase() === "customer" && (
  <div className="mb-4 text-center">
    <button
      type="button"
      onClick={addtocart}
      disabled={productQty <= 0}
      style={{
        background: 'linear-gradient(135deg, #28a745, #218838)',
        color: '#fff',
        fontSize: '1.2rem',
        fontWeight: 'bold',
        padding: '10px 40px',
        border: 'none',
        borderRadius: '50px',
        boxShadow: '0 4px 15px rgba(40, 167, 69, 0.4)',
        transition: 'all 0.3s ease-in-out',
        cursor: productQty <= 0 ? 'not-allowed' : 'pointer'
      }}
      onMouseOver={e => e.currentTarget.style.background = 'linear-gradient(135deg, #218838, #1e7e34)'}
      onMouseOut={e => e.currentTarget.style.background = 'linear-gradient(135deg, #28a745, #218838)'}
    >
      🛒 {msg}
    </button>
  </div>
)}

                        {/* Role-based actions for admin and seller */}
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {role === "1" && (
                                <button type="button" className="btn btn-outline-primary btn-lg px-4" onClick={() => toast.info('Admin: Edit Product feature coming soon!')}>Edit Product</button>
                            )}
                            {role === "2" && (
                                <button type="button" className="btn btn-outline-secondary btn-lg px-4" onClick={() => toast.info('Seller: Manage Stock feature coming soon!')}>Manage Stock</button>
                            )}
                        </div>

                        {/* Feedback section */}
                        <div className="mt-5">
                            <h5 className="fw-bold mb-3">Rate & Feedback</h5>
                            <div className='star-rating mb-3' id="stars">
                                {[...Array(5)].map((star, index) => {
                                    index += 1;
                                    return (
                                        <button id="star" type='button' key={index}
                                            className={index <= (hover || rating) ? "on" : "off"}
                                            onClick={() => setRating(index)}
                                            onMouseEnter={() => setHover(index)}
                                            onMouseLeave={() => setHover(rating)} >
                                            <span className='star'>&#9733;</span>
                                        </button>
                                    )
                                })}
                            </div>
                            <div className="form-floating mb-3">
                                <textarea className="form-control" placeholder="Leave a comment here" id="feedbackTextarea" onChange={(e) => setFeedbackDescription(e.target.value)}></textarea>
                                <label htmlFor="feedbackTextarea">Your feedback</label>
                            </div>
                            <button type='button' className='btn btn-outline-info float-end' style={{ marginTop: '5px' }} onClick={addComment}>Add Feedback</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
