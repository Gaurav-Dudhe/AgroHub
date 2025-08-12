import axios from "axios"
import { toast } from "react-toastify"
import { useEffect, useState } from "react"
import { URL } from "../../config"
import AddToOrder from '../../component/Order/AddToOrder';
import RazorpayButton from '../../component/Payment/RazorpayButton';
import { useNavigate } from 'react-router';
import Address from "../../component/Address/Address";
import "../Order/index.css"
import {collapse} from 'react-collapse';
const Order = () => {

    const userId = sessionStorage['id']
    const [itemOrder, setItemOrder] = useState([])
    const [totalCost, setTotalCost] = useState(0)
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    const [razorpayOrderId, setRazorpayOrderId] = useState("");
    // Call backend to create Razorpay order and set orderId
    const createRazorpayOrder = async () => {
        try {
            const response = await axios.post(`${URL}/agri-mart/api/payment/create-order`, { amount: totalCost });
            if (response.data && response.data.orderId) {
                setRazorpayOrderId(response.data.orderId);
                return response.data.orderId;
            } else {
                toast.error("Failed to create Razorpay order");
                return null;
            }
        } catch (err) {
            toast.error("Error creating Razorpay order");
            return null;
        }
    };

        const handlePaymentSuccess = (response) => {
            setPaymentSuccess(true);
            toast.success("Payment successful! Payment ID: " + response.razorpay_payment_id);
        };
    const [address, setAddress] = useState([])
    const [totalProductQty, setTotalProductQty] = useState(0)
    const [selectedAddress, setSelectedAddress] = useState([])
   console.log(userId)
    const navigator = useNavigate();
   
    
  

    const DisplayAddress = () => {
        const addressId = sessionStorage['selectedAddressId'];
        if (!addressId) {
            toast.warn('No address selected.');
            return;
        }
        console.log(addressId);
    const url = `${URL}/agri-mart/address/getaddressById?addressId=${addressId}`;
        axios.get(url).then((response) => {
            const result = response.data;
            if (result['status'] == 'success') {
                setSelectedAddress(result['data']);
                console.log(result['data']);
                console.log(selectedAddress);
            } else {
                toast.error(result['error']);
            }
        });

    }

    const AddAddress = () => {
        navigator("/addaddress");
    }
 

    


    const AddressList = () => {
    const url = `${URL}/agri-mart/address/getaddress?userId=${userId}`

    axios.get(url).then((response) => {
        const result = response.data;
        if (result['status'] == 'success') {
            setAddress(result['data'])
            console.log(result['data'])
            // Auto-select the first address if none is selected
            if (result['data'] && result['data'].length > 0 && !sessionStorage['selectedAddressId']) {
                sessionStorage['selectedAddressId'] = result['data'][0].addressId;
            }
        } else {
            toast.error(result['error'])
        }
    })
    }
 

    const TotalProductInCart = () => {
    const url = `${URL}/agri-mart/cart/totalproducts?userId=${userId}`

        axios.get(url).then((response) => {
            const result = response.data;
            if (result['status'] == 'success') {
                setTotalProductQty(result['data'])
            } else {
                toast.error(result['error'])
            }
        })
    }

    const TotalPrice = () => {
    const url = `${URL}/agri-mart/cart/totalprice?userId=${userId}`

        axios.get(url).then((response) => {
            const result = response.data;
            if (result['status'] == 'success') {
                setTotalCost(result['data'])
            } else {
                toast.error(result['error'])
            }
        })
        
    }
   




    

    const OderItemDetails = () => {

    const url = `${URL}/agri-mart/cart/user?userId=${userId}`

        axios.get(url).then((response) => {
            const result = response.data
            if (result['status'] == 'success') {
                setItemOrder(result['data'])
                console.log(result['data'])
                console.log("printing From order index.js")
                console.log(itemOrder)
                // setTotalCost(result['data'].totalCost) // Do not overwrite totalCost here
            }
            else {
                toast.error(result['error'])
            }
        })

    }

    useEffect(() => {
        OderItemDetails();
        TotalPrice();
        TotalProductInCart();
        AddressList();
        // Do NOT call createRazorpayOrder here!
        // Do NOT call DisplayAddress here to avoid repeated 'No address selected' toasts
    }, []);

    sessionStorage['totalCost'] = totalCost
   

    const checkout = () => {
    const cartIds =  itemOrder.map ((item) => item.cartId)
           
   
        const body ={
            totalCost,
            paymentModeId:1,
            userId,
            cartIds,
               }
        console.log(body)
       console.log(cartIds)
        const url = `${URL}/orders/placeorder`

        axios.post(url,body).then((response) => {
            const result = response.data
            if (result['status'] == 'success') {
                setSelectedAddress(result['data'])
                console.log(result['data'])
                console.log(selectedAddress)
            } else {
                toast.error(result['error'])
            }
        })

        navigator("/ordersummary");
    }
    
    
   
    return (
        <div>


            <div>
                <div>
                    <div className="row">
                        <div className="row">
                            <h3 className="label-control text-center m-3 text-success fw-bold">
                                Order Summary
                            </h3>
                        </div>



                        <div className="row">
                            <div className="col-7">
                                <div className="container rounded-top " id="OrderHeaderDiv2">

                                    <div className="row justify-content-center">
                                        <div className="col-lg-10 col-12 pt-3" >

                                            <div className="pt-2" >
                                                <h2 className="text-center">My Orders</h2>
                                            </div>

                                            <div className="row mt-3" id="OrderDiv2">
                                                <div className="col-5 text-left">
                                                    Image
                                                </div>
                                                <div className="col-4 ">
                                                    Name
                                                </div>
                                                <div className="col-1 text-center">
                                                    Price
                                                </div>
                                                <div className="col-2 text-center">
                                                    Quantity
                                                </div>
                                            </div>

                                            <div className="container">
                                                {Object.values(itemOrder).map((item, idx) => {
                                                    console.log("Index.js in Order ")
                                                    console.log(item)
                                                    // Use cartId or productId as key if available, else fallback to index
                                                    const key = item.cartId || item.productId || idx;
                                                    return <AddToOrder key={key} order={item} />
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-5">
                                <div className="d-grid gap-2">
                                    <button className="btn btn-primary"
                                        type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapseExample2"
                                        aria-expanded="true" aria-controls="collapseExample"
                                    >
                                        Delivey Address 
                                    </button>
                                    <div className="collapse" id="collapseExample2">
                                        <div className="card card-body" >
                                            <ul>
                                                {
                                                    Object.values(address).map((item) => {
                                                        console.log(item)
                                                        return <Address key={item.addressId || item.id || item} add={item} />
                                                    })}
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <div className="d-grid gap-2" style={{ paddingTop: '10px' }}>
                                    <button className="btn btn-primary"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#collapseExample3"
                                        aria-expanded="false"
                                        aria-controls="collapseExample"
                                        onClick={AddAddress}>
                                         Add Address
                                    </button>
                                </div>

                                <div className="d-grid gap-2" style={{ paddingTop: '10px' }}>
                                    <button className="btn btn-primary"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#collapseExample4"
                                        aria-expanded="false" aria-controls="collapseExample"
                                        onClick={DisplayAddress}>
                                        Selected Address
                                    </button>
                                    <div className="collapse" id="collapseExample4">
                                        <div className="card card-body">
                                            <div className="row ">
                                                <h6>{selectedAddress.fullAddress}, {' '}
                                                    {selectedAddress.city}, {' '}
                                                    {selectedAddress.district}, {' '}
                                                    {selectedAddress.state},{' '}
                                                    {selectedAddress.country} -
                                                    {selectedAddress.userPincode}</h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="d-grid gap-2" style={{ paddingTop: '10px' }}>
                                    <h6 className="label-control text-secondary">
                                        Total Product (
                                        <span >
                                            {totalProductQty}
                                        </span>)
                                    </h6>
                                </div>

                            </div>
                        </div>

                        <div className="row p-0">
                            <div className="container shadow-m bg-body rounded ml-2 pl-3"   >
                                <div className="row align-items-center m-3 p-2" id="OrderPageFooterDiv" >
                                    <div className="col p-1 align-items-right" >
                                        
                                            <b >
                                                Total Amount to be Paid = Rs.
                                                <span >
                                                   
                                                   {'  '} {totalCost}
                                                  
                                                </span>
                                            </b>
                                       
                                    </div>

                                                                        <div className="col p-1 align-items-right" >
                                                                                {/* Razorpay Payment Button - create order and pay in one click */}
                                                                                {!paymentSuccess && (
                                                                                    <button className="btn btn-primary" onClick={async () => {
                                                                                        const orderId = await createRazorpayOrder();
                                                                                        if (orderId) {
                                                                                            // Use RazorpayButton logic directly here for simplicity
                                                                                            const script = document.createElement('script');
                                                                                            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
                                                                                            script.async = true;
                                                                                            document.body.appendChild(script);
                                                                                            script.onload = () => {
                                                                                                const options = {
                                                                                                    key: require('../../config').RAZORPAY_KEY_ID,
                                                                                                    amount: totalCost * 100,
                                                                                                    currency: 'INR',
                                                                                                    name: 'AgroKart',
                                                                                                    description: 'Order Payment',
                                                                                                    order_id: orderId,
                                                                                                    handler: handlePaymentSuccess,
                                                                                                    prefill: { name: '', email: '', contact: '' },
                                                                                                    theme: { color: '#3399cc' },
                                                                                                };
                                                                                                const rzp = new window.Razorpay(options);
                                                                                                rzp.open();
                                                                                            };
                                                                                        } else {
                                                                                            toast.error("Failed to create Razorpay order");
                                                                                        }
                                                                                    }}>
                                                                                        Pay with Razorpay
                                                                                    </button>
                                                                                )}
                                                                                <div className="mt-2">
                                                                                        <button className="btn btn-md text-white float-end "
                                                                                                style={{ background: 'green' }}
                                                                                                onClick={checkout}
                                                                                                disabled={!paymentSuccess}
                                                                                        >
                                                                                                Confirm
                                                                                        </button>
                                                                                </div>
                                                                        </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Order