import  './order.css'


const Orders = (props) =>{

    const { order } = props

    console.log(order)

    return (
        <div className="row" >




  <section className="vh-100 gradient-custom-2">
  <div className="container py-5 h-100">
  <div className="row d-flex justify-content-center align-items-center h-100">
  <div className="col-md-10 col-lg-8 col-xl-6">
  <div className="card card-stepper" style={{borderRadius:"16px"}}>
          <div className="card-header p-4">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <p className="text-muted mb-2"> Order ID <span className="fw-bold text-body">{order.orderId}</span></p>
                <p className="text-muted mb-0"> Place On <span className="fw-bold text-body">{order.orderDate}</span> </p>
              </div>
              <div>
                
              </div>
            </div>
          </div>
          <div className="card-body p-4">
            <div className="d-flex flex-row mb-4 pb-2">
              <div className="flex-fill">
                <h5 className="bold">{order.productName}xyz</h5>
                <p className="text-muted">{order.quantity}abc</p>
                <h4 className="mb-3"> ₹{order.totalCost}<span className="small text-muted"> via (COD) </span></h4>
                
              </div>
              <div>
                <img class="align-self-center img-fluid" src={order.productImage} width="250"/>
              </div>
            </div>
            <ul id="progressbar-1" class="mx-0 mt-0 mb-5 px-0 pt-0 pb-4">
              <li class="step0 active" id="step1"><span style={{marginLeft:"22px",marginTop:"12px"}}>PLACED</span></li>
              <li class="step0 active text-center" id="step2"><span>SHIPPED</span></li>
              <li class="step0 active text-center" id="step3"><span style={{marginRight:"22px"}}>DELIVERED</span></li>
            </ul>
          </div>
          <div class="card-footer p-4">
        
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

</div>


















    )
}

export default Orders