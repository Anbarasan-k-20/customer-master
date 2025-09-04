import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const CustomerMaster = () => {
  return (
    <div>
      <div className="container my-4">
      <h3 className="mb-4 text-center">Customer Master</h3>

        <h5 className="mb-3">Customer Details</h5>
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Customer Name *</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter full name"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Mobile Number *</label>
           <input
              type="text"
              className="form-control"
              placeholder="10-digit mobile number"
              maxLength="10"
              minLength="10"
              required
              onInput={(e) => { e.target.value = e.target.value.replace(/\D/g, "");}}/>
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">GSTIN</label>
            <input
              type="text"
              className="form-control"
              placeholder="Optional GSTIN"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="example@mail.com"
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Billing Address *</label>
            <textarea
              className="form-control"
              rows="2"
              placeholder="Enter billing address"
              required
            ></textarea>
          </div>
          <div className="col-md-6">
            <label className="form-label">Shipping Address</label>
            <textarea
              className="form-control"
              rows="2"
              placeholder="Enter shipping address"
            ></textarea>
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">State *</label>
            <select className="form-select" required>
              <option>Select State</option>
              <option>Tamil Nadu</option>
              <option>Karnataka</option>
              <option>Maharashtra</option>
              <option>Delhi</option>
              <option >Kerala</option>
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label">Credit Limit</label>
            <input
              type="number"
              className="form-control"
              placeholder="e.g. 50000"
            />
          </div>
          <div className="col-md-3">
            <label className="form-label">Opening Balance</label>
            <input
              type="number"
              className="form-control"
              placeholder="e.g. 1000"
            />
          </div>
        </div>

        <div className="text-end">
          <button className="btn btn-secondary me-2">Cancel</button>
          <button className="btn btn-primary">Save Customer</button>
        </div>
      </div>
    </div>
  );
};

export default CustomerMaster;
