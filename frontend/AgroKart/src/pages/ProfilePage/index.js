
import { useState } from 'react';
import axios from 'axios';
import React, { useEffect } from 'react';
import { toast } from 'react-toastify';
import { report, URL } from "../../config";
import { useNavigate, useRoutes } from 'react-router';
import "./index.css";

// Admin delete product handler
const deleteProductById = () => {
    const productId = prompt('Enter the Product ID to delete:');
    if (!productId) return;
    const url = `${URL}/agri-mart/products/delete-product?productId=${productId}`;
    axios.delete(url)
        .then((response) => {
            const result = response.data;
            if (result['status'] === 'success') {
                toast.success('Product deleted successfully');
            } else {
                toast.error(result['error'] || 'Failed to delete product');
            }
        })
        .catch(() => {
            toast.error('Failed to delete product.');
        });
};


const ProfilePage = () => {
    const showallorders = () => {
        navigate("/allorders");
    };
    const addcatsubcat = () => {
        navigate("/addcatesubcate");
    };
    const showUsers = () => {
        navigate("/users");
    };


    const { id } = sessionStorage;
   
    const [user, setUser] = useState([]);
    const [userName, setUserName] = useState()
    const [userContactNo, setUserContactNo] = useState()
    const navigate = useNavigate()

    const profile = () => {

    const url = `${URL}/agri-mart/users/getuser?userId=${id}`
        axios.get(url).then((response) => {
            const result = response.data
            console.log(result);

            if (result['status'] == 'success') {

                setUser(result['data'])
                
            }
            else {
                toast.warning(result['error'])
            }


        })
    }
   console.log(user);

    let name= user.userName
    let email=user.userEmail
    let contactno=user.userContactNo
    let userImage = user.userImage; // preserve current image
    
{/*
    const uploadImage = () => {
        const url = `${URL}/upload/file/user/${id}`

        const body = {
            
        }
     const   headers = {'Accept': 'application/json', 'content-Type':'multipart/form-data'}

        axios.post(url, formData,headers).then((response) => {
            const result = response.data
           
           // window.alert("beware")
           // toast.success("Now click on save changes to save Changes")
            if (result['status'] == 'success') {
                setprofileImg(result['data'])
                console.log(result['data'])
                
               
            } else {
                toast.error("image unavailable")
            }
        })
        window.location.reload()
    }

*/}

    const updateprofile = () => {
        console.log("im inside update")

        const body = {
            userName: name,
            userContactNo: contactno,
            userEmail: email,
            role: user.role,
            userAadharNo: user.userAadharNo,
            userPassword: user.userPassword,
            userRole: user.userRole,
            userId: user.userId,
            userImage: userImage // include current image to preserve it
        }

        // url to call the api
    const url = `${URL}/agri-mart/users/updateprofile?userId=${id}`

        // http method: post
        // body: contains the data to be sent to the API
        axios.put(url, body).then((response) => {
            // get the data from the response
            const result = response.data
            console.log(result)
            if (result['status'] == 'success') {
                toast.success('Successfully updated up new user')

               window.location.reload()
            } else {
                toast.error(result['error'])
            }
        })

    }
    

    const uploadedproductbyuser = () => {
        navigate("/uploadedproductbyuser")
    }


    const companydetails = () => {

        navigate("/addcompany")

    }


    //console.log(allorder)
    const addAddressByid = () => {

        navigate("/addshowaddress")

    }

    const naviagettoaddproduct = () => {
        navigate("/addproduct")
    }
    // ...existing code...

    const OrderReport= () => {
        console.log("im inside Order Report")

        // url to call the api
        const url = `${URL}/users/generate-orders-report`
        axios.get(url).then((response) => {
            // get the data from the response
            const result = response.data
            console.log(result)
            if (result['status'] == 'success') {
                toast.success('Order Report Downloaded')
                window.location.reload()
            } else {
                toast.error(result['error'])
            }
        })

    }
    

//profile function will be get executed when the component is get loaded
    useEffect(() => {
        console.log("calling method  profile")
        profile();

    }, [])




    return (


        <div className="profile-bg-gradient py-5">
            <div className="row justify-content-center align-items-center">
                {user.userRole == "2" && (
                    <div className="col-md-4 mb-4">
                        <div className="card shadow-lg border-0 p-4 profile-action-card">
                            <h4 className="text-center mb-4 text-primary fw-bold">Seller Actions</h4>
                            <button type="button" className="btn btn-gradient btn-block mb-3" style={{borderRadius: '10px', fontSize: '1.1rem', padding: '14px 0', fontWeight: 600, letterSpacing: 1}} onClick={naviagettoaddproduct}>Add Product</button>
                            <button className="btn btn-gradient btn-block mb-3" type="button" style={{borderRadius: '10px', fontSize: '1.1rem', padding: '14px 0', fontWeight: 600, letterSpacing: 1}} onClick={() => navigate('/updateproduct')}>Update Product</button>
                            <button className="btn btn-gradient-danger btn-block mb-3" type="button" style={{borderRadius: '10px', fontSize: '1.1rem', padding: '14px 0', fontWeight: 600, letterSpacing: 1}} onClick={deleteProductById}>Delete Product</button>
                        </div>
                    </div>
                )}
                {user.userRole == "3" && (
                    <div className="col-md-4 mb-4">
                        <div className="card shadow-lg border-0 p-4 profile-action-card">
                            <h4 className="text-center mb-4 text-primary fw-bold">Customer Actions</h4>
                            <button className="btn btn-gradient btn-block mb-3" type="button" style={{borderRadius: '10px', fontSize: '1.1rem', padding: '14px 0', fontWeight: 600, letterSpacing: 1}} onClick={addAddressByid}>Add/Show Address</button>
                            <button className="btn btn-gradient btn-block mb-3" type="button" style={{borderRadius: '10px', fontSize: '1.1rem', padding: '14px 0', fontWeight: 600, letterSpacing: 1}} onClick={showallorders}>Show all orders</button>
                        </div>
                    </div>
                )}
                {user.userRole == "1" && (
                    <div className="col-md-4 mb-4">
                        <div className="card shadow-lg border-0 p-4 profile-action-card">
                            <h4 className="text-center mb-4 text-primary fw-bold">Admin Actions</h4>
                            <button className="btn btn-gradient btn-block mb-3" type="button" style={{borderRadius: '10px', fontSize: '1.1rem', padding: '14px 0', fontWeight: 600, letterSpacing: 1}} onClick={() => navigate('/updateproduct')}>Update Product</button>
                            <button className="btn btn-gradient-danger btn-block mb-3" type="button" style={{borderRadius: '10px', fontSize: '1.1rem', padding: '14px 0', fontWeight: 600, letterSpacing: 1}} onClick={deleteProductById}>Delete Product</button>
                            <button className="btn btn-gradient btn-block mb-3" style={{borderRadius: '10px', fontSize: '1.1rem', padding: '14px 0', fontWeight: 600, letterSpacing: 1}} type="button" onClick={addcatsubcat}>Add Category</button>
                            <button className="btn btn-gradient btn-block mb-3" style={{borderRadius: '10px', fontSize: '1.1rem', padding: '14px 0', fontWeight: 600, letterSpacing: 1}} type="button" onClick={showUsers}>Show Users</button>
                        </div>
                    </div>
                )}
                <div className="col-md-6">
                    <div className="card shadow-lg border-0 p-4 profile-info-card">
                        <h3 className='text-center mb-4 text-success fw-bold' id='allproduct'>
                            <span style={{background: 'linear-gradient(90deg, #43cea2 0%, #185a9d 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
                                {user.userName}'s Profile
                            </span>
                        </h3>
                        <div className="mb-3">
                            <label htmlFor="userId" className="label-control mb-2 fw-bold">UserId</label>
                            <input id="userId" className="form-control" value={user.userId || ''} readOnly />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="userName" className="label-control mb-2 fw-bold">User Name</label>
                            <input id="userName" onChange={(e) => { name = e.target.value }} type="text" className="form-control" placeholder='User Name' defaultValue={user.userName || ''} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="userEmail" className="label-control mb-2 fw-bold">Email Address</label>
                            <input id="userEmail" onChange={(e) => { email = e.target.value }} type="email" className="form-control" placeholder='Your Email' value={user.userEmail || ''} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="userContactNo" className="label-control mb-2 fw-bold">Contact No</label>
                            <input id="userContactNo" onChange={(e) => { contactno = e.target.value }} type="text" className="form-control" placeholder='Your Mobile' defaultValue={user.userContactNo || ''} />
                        </div>
                        <div className="mb-3 text-center mt-2">
                            <button onClick={() => { updateprofile(); navigate('/homePage'); }} className="btn btn-gradient fw-bold" style={{ width: '100%', maxWidth: '350px', margin: '0 auto', display: 'block', borderRadius: '10px', fontSize: '1.1rem', padding: '12px 0', letterSpacing: 1 }}>Save changes</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProfilePage