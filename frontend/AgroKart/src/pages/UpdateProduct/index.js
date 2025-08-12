// src/pages/UpdateProduct/index.jsx
import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { URL } from "../../config";

const UpdateProduct = () => {
  // read pid saved earlier (fallback to 'productId' if that's what you stored)
  const pid =
    sessionStorage.getItem("pid") || sessionStorage.getItem("productId");
  const navigate = useNavigate();

  const [product, setProduct] = useState({});
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [dis, setDis] = useState("");
  // image handling
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [updateImage, setUpdateImage] = useState(false); // opt-in flag
  const fileInputRef = useRef(null);

  // helper: server image url (standardize one path)
  const serverImageUrl = (id) => id ? `${URL}/agri-mart/products/image/${id}` : null;

  useEffect(() => {
    if (!pid) {
      toast.error("Missing product id");
      return;
    }
    const productUrl = `${URL}/agri-mart/products/productbyid?productId=${pid}`;
    axios.get(productUrl)
      .then((response) => {
        const result = response.data;
        if (result?.status === "success") {
          const data = result.data || {};
          setProduct(data);
          setName(data.productName || "");
          setDesc(data.productDescription || "");
          setQty(data.productQty ?? "");
          setPrice(data.productPrice ?? "");
          setDis(data.discount ?? "");
          setImage(null);
          // Do NOT set imagePreview here; only set it when a new file is picked
        } else {
          toast.warning(result?.error || "Failed to load product");
        }
      })
      .catch((e) => {
        console.error(e);
        toast.error("Failed to load product");
      });
  }, [pid]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0] || null;
    setImage(file);
    setUpdateImage(!!file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const clearPickedImage = () => {
    setImage(null);
    setUpdateImage(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setImagePreview(null);
  };

  const update = () => {
    if (!pid) return;
    const nPrice = Number(price) || 0;
    const nDis = Number(dis) || 0;
    const finalPrice = +(nPrice - (nPrice * nDis) / 100).toFixed(2);
    const body = {
      productName: name,
      productDescription: desc,
      productQty: qty,
      productPrice: nPrice,
      discount: nDis,
      finalPrice,
      userId: product.userId,
      categoryId: product.categoryId,
    };
    const url = `${URL}/agri-mart/products/updateproduct?productId=${pid}`;
    axios.put(url, body)
      .then((response) => {
        const result = response.data;
        if (result?.status !== "success") {
          toast.error(result?.error || "Update failed");
          return;
        }
        // Upload image ONLY if opted in AND a file is selected
        if (updateImage && image) {
          const imgForm = new FormData();
          imgForm.append("file", image);
          axios.post(
            `${URL}/agri-mart/products/upload/file/product/${pid}`,
            imgForm,
            { headers: { "Content-Type": "multipart/form-data" } }
          )
            .then(() => {
              toast.success("Product and image updated");
              setImagePreview(`${serverImageUrl(pid)}?t=${Date.now()}`);
              clearPickedImage();
              setTimeout(() => navigate("/homePage"), 800);
            })
            .catch(() => {
              toast.error("Product updated, but image upload failed");
              setTimeout(() => navigate("/homePage"), 800);
            });
        } else {
          toast.success("Product updated");
          navigate("/homePage");
        }
      })
      .catch((e) => {
        console.error(e);
        toast.error("Update failed");
      });
  };

  // Only show Update button if user is admin or seller
  const role = (sessionStorage["role"] || "").toLowerCase();
  const canUpdate = role === "admin" || role === "seller";

  return (
    <div className="container-xxl p-0" style={{ background: "#f8ffff", minHeight: "100vh" }}>
      <div className="container">
        <h3 className="label-control text-center m-3 text-danger fw-bold" style={{ background: "#ffff66", borderRadius: "8px", padding: "10px 0" }}>
          Update Product
        </h3>
        <div className="row" id="container">
          <div className="col-sm-2" />
          <div className="col-sm-8 mt-3" id="addProduct" style={{ background: "#fff", borderRadius: "16px", boxShadow: "0 2px 16px rgba(0,0,0,0.08)", padding: "32px 24px", marginBottom: "32px" }}>
            <div className="form">
              <div className="mb-3">
                <label className="label-control mb-2 fw-bold">Product Id</label>
                <input type="text" className="form-control" placeholder="Product Id" value={pid || ""} disabled />
              </div>
              <div className="mb-3">
                <label className="label-control mb-2 fw-bold">Product Name</label>
                <input type="text" className="form-control" placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="label-control mb-2 fw-bold">Product Image</label>
                <input ref={fileInputRef} type="file" className="form-control" accept="image/*" onChange={handleImageChange} />
                <div className="form-check mt-2">
                  <input className="form-check-input" type="checkbox" id="updateImageToggle" checked={updateImage} onChange={(e) => setUpdateImage(e.target.checked)} disabled={!image} />
                  <label className="form-check-label" htmlFor="updateImageToggle">Upload this image with the update</label>
                </div>
                {image && (
                  <button type="button" className="btn btn-sm btn-outline-secondary mt-2" onClick={clearPickedImage}>Remove selected image</button>
                )}
                {imagePreview && (
                  <div className="mt-2">
                    <img src={imagePreview} alt="Preview" style={{ maxWidth: "200px", maxHeight: "200px" }} />
                  </div>
                )}
              </div>
              <div className="mb-3">
                <label className="label-control mb-2 fw-bold">Product Description</label>
                <input type="text" className="form-control" placeholder="Product Description" value={desc} onChange={(e) => setDesc(e.target.value)} />
              </div>
              <div className="row mb-3">
                <div className="col">
                  <label className="label-control mb-2 fw-bold">Product Quantity</label>
                  <input type="number" className="form-control" placeholder="Product Quantity" value={qty} onChange={(e) => setQty(e.target.value)} min="0" />
                </div>
                <div className="col">
                  <label className="label-control mb-2 fw-bold">Product Price</label>
                  <input type="number" className="form-control" placeholder="Product Price" value={price} onChange={(e) => setPrice(e.target.value)} min="0" step="0.01" />
                </div>
                <div className="col">
                  <label className="label-control mb-2 fw-bold">Product Discount (%)</label>
                  <input type="number" className="form-control" placeholder="Product Discount" value={dis} onChange={(e) => setDis(e.target.value)} min="0" max="100" step="0.01" />
                </div>
              </div>
              {canUpdate && (
                <div className="mb-3 text-center mt-3 pt-3">
                  <button onClick={update} className="btn fw-bold" style={{ background: "#222", color: "#fff", borderRadius: "8px", width: "100%", maxWidth: "350px", fontSize: "1rem", padding: "10px 0", margin: "0 auto", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", letterSpacing: "1px", border: "none", transition: "background 0.2s", display: "block" }} disabled={!pid}>
                    Update Product
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="col-sm-2" />
        </div>
      </div>
    </div>
  );
};

export default UpdateProduct;