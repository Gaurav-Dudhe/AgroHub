const OrderItem = (props) => {
    const { product } = props
    console.log("in order item")
console.log(product.product)
    return (
        
        <div>
           
            <div className="row mt-4 mb-4">
                <div className="col-4 text-center">
                                                            <img
                                                                src={product.product.productId ? `${process.env.REACT_APP_API_URL || ''}/products/image/${product.product.productId}` : require('../../assets/Logo.png')}
                                                                onError={e => { e.target.onerror = null; e.target.src = require('../../assets/Logo.png'); }}
                                                                width="100"
                                                                height="100"
                                                                id="OrderItemDiv"
                                                            />
                </div>
                <div className="col-1"></div>
               <div className="col-7 p-0">
                <div className="row ">
                    <div className="col-7 text-center">
                        <h5>{product.product.productName}</h5>
                    </div>
                    <div className="col-3">
                        <b>{product.product.finalPrice}</b>
                    </div>
                    <div className="col-2">
                        <b>{product.qty}</b>
                    </div>
                </div>
                </div>
                
            </div>
            <hr />
        </div>
    )
}

export default OrderItem