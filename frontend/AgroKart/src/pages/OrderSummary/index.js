import axios from "axios";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { URL } from "../../config";
import AddToSummary from "../../component/OrderSummary/AddToSummary";
import { useNavigate } from 'react-router';
import Address from "../../component/Address/Address";

const OrderSummary = () => {
  const userId = sessionStorage['id'];
  const role = sessionStorage['role']?.toLowerCase(); // ensure lowercase check
  const [itemOrder, setItemOrder] = useState([]);
  const [totalProductQty, setTotalProductQty] = useState(0);
  const [selectedAddress, setSelectedAddress] = useState([]);
  const [totalCost, setTotalCost] = useState(0);
  const totalcost = sessionStorage['totalCost'];

  const OderItemDetails = () => {
    const url = `${URL}/agri-mart/cart/user?userId=${userId}`;
    axios.get(url).then((response) => {
      const result = response.data;
      if (result.status === 'success') {
        setItemOrder(result.data);
      } else {
        toast.error(result.error);
      }
    });
  };

  const TotalProductInCart = () => {
    const url = `${URL}/agri-mart/cart/totalproducts?userId=${userId}`;
    axios.get(url).then((response) => {
      const result = response.data;
      if (result.status === 'success') {
        setTotalProductQty(result.data);
      } else {
        toast.error(result.error);
      }
    });
  };

  const DisplayAddress = () => {
    const addressId = sessionStorage['selectedAddressId'];
    const url = `${URL}/agri-mart/address/getaddressById?addressId=${addressId}`;
    axios.get(url).then((response) => {
      const result = response.data;
      if (result.status === 'success') {
        setSelectedAddress(result.data);
      } else {
        toast.error(result.error);
      }
    });
  };

  useEffect(() => {
    if (role === "customer") {
      OderItemDetails();
      TotalProductInCart();
      DisplayAddress();
    }
  }, []);

  if (role !== "customer") {
    return (
      <div className="container text-center py-5">
        <h3 className="text-danger fw-bold">🚫 Access Denied</h3>
        <p className="text-muted">This page is only available for customers.</p>
      </div>
    );
  }

  return (
    <div className="container py-4" style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">

          {/* Title */}
          <div className="text-center mb-4">
            <h2 className="fw-bold text-success">🛒 Order Summary</h2>
            <p className="text-muted">Review your items and delivery details before confirming</p>
          </div>

          {/* Product Details - Use only SItem card layout for each order item */}
          <div className="mb-4">
            {itemOrder.length > 0 ? (
              itemOrder.map((item, index) => <AddToSummary key={index} order={item} />)
            ) : (
              <p className="text-muted text-center">No items found in your order.</p>
            )}
          </div>

          {/* Summary Info */}
          <div className="card shadow-sm mb-4 border-0" style={{ borderRadius: "12px" }}>
            <div className="card-body">
              <h6 className="fw-bold mb-3">
                Total Products: <span className="badge bg-primary">{totalProductQty}</span>
              </h6>
              <h6 className="fw-bold">
                Paid Amount: <span className="badge bg-warning text-dark">₹{totalcost}</span>
              </h6>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="card shadow-sm mb-4 border-0" style={{ borderRadius: "12px" }}>
            <div className="card-header bg-info text-white fw-bold" style={{ borderRadius: "12px 12px 0 0" }}>
              Delivery Address
            </div>
            <div className="card-body">
              {selectedAddress ? (
                <p className="mb-0">
                  {selectedAddress.fullAddress}, {selectedAddress.city}, {selectedAddress.district}, {selectedAddress.state}, {selectedAddress.country} - {selectedAddress.userPincode}
                </p>
              ) : (
                <p className="text-muted">No address selected.</p>
              )}
            </div>
          </div>

          {/* Thank You */}
          <div className="text-center py-4">
            <h3 className="fw-bold text-success animate__animated animate__fadeInDown">
              ✅ Thank You for Your Order!
            </h3>
            <p className="text-muted">Your items will be delivered soon. Stay tuned!</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
