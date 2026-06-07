import { useState } from "react";
import { registerVisitor }
from "../api/visitorApi";
import MainLayout from "../layouts/MainLayout";

import { useNavigate }
from "react-router-dom";

function RegisterVisitor() {

  const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const [visitor,setVisitor] =
    useState({

      fullName:"",
      email:"",
      phoneNumber:"",
      company:"",
      idNumber:"",
      address:""
    });

  const handleChange = (e)=>{

    setVisitor({
      ...visitor,
      [e.target.name]:
      e.target.value
    });
  };

const submit = async (e) => {

    e.preventDefault();

    try {

        setLoading(true);
        setError("");

        await registerVisitor(visitor);

        setSuccess(
            "Visitor registered successfully"
        );

        setTimeout(() => {
            navigate("/visitors");
        }, 1500);

    } catch (err) {

        setError(
            err.response?.data?.message ||
            "Failed to register visitor"
        );

    } finally {

        setLoading(false);
    }
};

  return (

    <MainLayout>

            <div className="card">
              <div className="card-header">
                <h2>Register Visitor</h2>
              </div>
              
{error && (

    <div className="alert alert-danger">
        {error}
    </div>

)}

{success && (

    <div className="alert alert-success">
        {success}
    </div>

)}
 <div className="card-body">
      <form onSubmit={submit}>

    <div className="row">

        <div className="col-md-6">

            <label className="form-label">
                Full Name *
            </label>

            <input
                type="text"
                name="fullName"
                value={visitor.fullName}
                className="form-control"
                required
                onChange={handleChange}
            />

        </div>

        <div className="col-md-6">

            <label className="form-label">
                Email *
            </label>

            <input
                type="email"
                name="email"
                value={visitor.email}
                className="form-control"
                required
                onChange={handleChange}
            />

        </div>

   

       <div className="col-md-6 mt-3">

    <label className="form-label">
        Phone Number *
    </label>

    <input
        type="tel"
        name="phoneNumber"
        value={visitor.phoneNumber}
        className="form-control"
        required
        onChange={handleChange}
    />

</div>
  <div className="col-md-6 mt-3">

    <label className="form-label">
        Company *
    </label>
          <input
            name="company"
            className="form-control mb-3"
            placeholder="Company"
            onChange={handleChange}
          /></div>

       <div className="col-md-6">

    <label className="form-label">
        ID Number *
    </label>

    <input
        type="text"
        name="idNumber"
        value={visitor.idNumber}
        maxLength={13}
        className="form-control"
        required
        onChange={handleChange}
    />

</div>

  <div className="mt-3">

    <label className="form-label">
        Address
    </label>

    <textarea
        name="address"
        value={visitor.address}
        className="form-control"
        placeholder="Enter visitor address"
        rows="3"
        onChange={handleChange}
    />
 </div>
</div>
<div className="d-flex gap-4 mt-4">

    <button
        type="submit"
        className="btn btn-success"
        disabled={loading}
    >

        {loading
            ? "Saving..."
            : "Save Visitor"}

    </button>

    <button
        type="button"
        className="btn btn-secondary"
        onClick={() => navigate("/visitors")}
    >

        Cancel

    </button>

</div>

      </form>

     </div>

            </div>
        </MainLayout>
  );
}

export default RegisterVisitor;