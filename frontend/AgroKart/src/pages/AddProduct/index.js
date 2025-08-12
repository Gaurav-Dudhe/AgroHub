import React from 'react'
import { useState,useEffect } from 'react'
import { toast } from 'react-toastify'
import { URL } from "../../config";
import { useNavigate } from 'react-router'
import axios from 'axios'
const AddProduct = () => {
    const { id } = sessionStorage;
    const [userId, setUserId] = useState(id);
    const navigate = useNavigate()
    const [categoryId, setcategoryId] = useState('');
    const [subCategoryName, setsubCategoryName] = useState('');
    const [productName, setproductName] = useState('');
    const [productImage, setproductImage] = useState('');
    const [productImagePreview, setProductImagePreview] = useState(null);
    const [productDescription, setproductDescription] = useState('');
    const [productQty, setproductQty] = useState('');
    const [productPrice, setproductPrice] = useState('');
    const [discount, setDiscount] = useState('');
    const [finalPrice, setFinalPrice] = useState('');
    const [categoryName, setCategoryName] = useState('');
    const [category, setCategory] = useState([]); 

    //const [flag,setFlag] =useState(true)

    const Allcategory = () => {

    const url = `${URL}/agri-mart/categories`
        axios.get(url).then((response) => {
            
          const result = response.data
             
          console.log(result)
          setCategory(result['data'])
          console.log("Categories"+category);
           {/* if (result['status'] == 'success') {
                           SetRoles(result['data'])
                //setFlag(false)
               
            }
            else {
                toast.warning(result['error'])
            }
          */}

        })
    
    }
    useEffect(() => {
        console.log("calling method all Categories")
        Allcategory();
         }, [])








    //add category
    const addProduct = () => {
        if (productName.length == 0) {
            toast.warning('Please enter product Name')
            //   } else if (productImage.length == 0) {
            //     toast.warning('Please enter productImage')
        } else if (productDescription.length == 0) {
            toast.warning('Please enter productDescription')
        } else if (productQty.length == 0) {
            toast.warning('Please enter productQuantity')
        } else if (productPrice.length == 0) {
            toast.warning('Please enter  productPrice')
        } else if (discount.length == 0) {
            toast.warning('Please enter productDiscount ')
        } else {
            const body = {
                productName,
                productDescription,
                productQty,
                productPrice,
                discount,
                finalPrice,
                userId,
                categoryId
            }

            const url = `${URL}/agri-mart/products/addproduct`;
            axios.post(url, body).then((response) => {
                const result = response.data;
                if (result['status'] === 'success') {
                    toast.success('Successfully added the Product');
                    const productId = result['data'] && result['data'].productId;
                    if (!productId) {
                        toast.error('Product ID not returned from server. Image upload cancelled.');
                        navigate('/homePage');
                        return;
                    }
                    if (productImage) {
                        const formData = new FormData();
                        formData.append('file', productImage);
                        const uploadUrl = `${URL}/agri-mart/products/upload/file/product/${productId}`;
                        axios.post(uploadUrl, formData, {
                            headers: { 'Accept': 'application/json', 'Content-Type': 'multipart/form-data' }
                        }).then((imgRes) => {
                            const imgResult = imgRes.data;
                            if (imgResult['status'] === 'success') {
                                navigate('/homePage');
                            } else {
                                toast.error('Image upload failed: ' + (imgResult['error'] || 'Unknown error'));
                            }
                        }).catch(() => {
                            toast.error('Image upload failed.');
                        });
                    } else {
                        toast.warning('No image selected, product added without image.');
                        navigate('/homePage');
                    }
                } else {
                    toast.warning(result['error']);
                }
            }).catch(() => {
                toast.error('Failed to add product.');
            });
        }
    }







    return (<div className="container-xxl p-0">
    <div className="container">
            <h3 className="label-control text-center m-3 text-danger fw-bold">Add Products</h3>
            <div className="row" id='container'>



                <div className="col-sm-8 mt-3" id="addProduct">
                    <div className="form">

                        <div className="row mb-3" >
                            <div className="col">
                            <label htmlFor="categorySelect" className="label-control mb-2 fw-bold">
                                select category <i className='text-danger'>*</i>
                            </label>

                                <select id="categorySelect" className="form-select"
                                    onChange={
                                        (e) => {
                                            setcategoryId(e.target.value)
                                        }} aria-label="Default select example">
                                    <option>select option below</option>
                                    {category.map(({categoryName,categoryId })=>(
                                         <option key={categoryName} value={categoryId}>    
                                            {categoryName}
                                         </option>
                                       ))}
  
                                </select>

                            </div>
                            
                        </div>


                        <div className="mb-3">
                            <label htmlFor="productNameInput" className="label-control mb-2 fw-bold">
                                Product Name <i className='text-danger'>*</i>
                            </label>

                            <input
                                id="productNameInput"
                                onChange={(e) => {
                                    setproductName(e.target.value)
                                }}
                                type="text"
                                className="form-control"
                                placeholder='Product Name'
                            />
                        </div>

                        {/* <div className="mb-3">
                            <label htmlFor="" className="label-control mb-2 fw-bold">
                                ProductImage <i className='text-danger'>*</i>
                            </label>


                            <input
                                onChange={(e) => {
                                    setproductImage(e.target.value)
                                }}
                                type="text"
                                className="form-control"
                                placeholder='Product Image'
                            />
                        </div> */}



                        <div className="mb-3">
                            <label htmlFor="productDescriptionInput" className="label-control mb-2 fw-bold">
                                ProductDescription <i className='text-danger'>*</i>
                            </label>
                            <input
                                id="productDescriptionInput"
                                onChange={(e) => {
                                    setproductDescription(e.target.value)
                                }}
                                type="text"
                                className="form-control"
                                placeholder='Product Description'
                            />


                        </div>



                        <div className="row mb-3" >
                            <div className="col">

                                <label htmlFor="productQtyInput" className="label-control mb-2 fw-bold">
                                    Product Quantity <i className='text-danger'>*</i>
                                </label>
                                <input
                                    id="productQtyInput"
                                    onChange={(e) => {
                                        setproductQty(e.target.value)
                                    }}
                                    type="text"
                                    className="form-control"
                                    placeholder='Product Quantity'
                                />

                            </div>




                            <div className="col">
                                <label htmlFor="productPriceInput" className="label-control mb-2 fw-bold">
                                    Product Price <i className='text-danger'>*</i>
                                </label>
                                <input
                                    id="productPriceInput"
                                    onChange={(e) => {
                                        setproductPrice(e.target.value)
                                    }}
                                    type="text"
                                    className="form-control"
                                    placeholder='Product Price '
                                />


                            </div>

                            <div className="col">
                                <label htmlFor="productDiscountInput" className="label-control mb-2 fw-bold">
                                    Product Discount <i className='text-danger'>*</i>
                                </label>
                                <input
                                    id="productDiscountInput"
                                    onChange={(e) => {
                                        setDiscount(e.target.value)
                                    }}
                                    type="text"
                                    className="form-control"
                                    placeholder='Product Discount '
                                />

                            </div>
                        </div>

                        <div className="form-group">
                            <form >
                                <label htmlFor="productImageInput" className="label-control mb-2 fw-bold">
                                    Product Image <i className='text-danger'>*</i>
                                </label>
                                <input
                                    type="file"
                                    className="form-control-file"
                                    id="productImageInput"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        setproductImage(file);
                                        if (file) {
                                            const reader = new FileReader();
                                            reader.onloadend = () => {
                                                setProductImagePreview(reader.result);
                                            };
                                            reader.readAsDataURL(file);
                                        } else {
                                            setProductImagePreview(null);
                                        }
                                    }}
                                />
                            </form>
                            {productImagePreview && (
                                <div className="mt-2">
                                    <img
                                        src={productImagePreview}
                                        alt="Preview"
                                        style={{ maxWidth: '200px', maxHeight: '200px', border: '1px solid #ccc' }}
                                    />
                                </div>
                            )}
                        </div>

                        <div className="mb-3 text-center mt-3 pt-3">
                            <button  id='button2'onClick={addProduct} className="btn btn-lg btn-block btn-success fw-bold">
                                Add Product
                            </button>

                        </div>


                        
                        <div></div>
                    </div>
                </div>


              


            </div>
        </div>
    </div>
    );

}

export default AddProduct