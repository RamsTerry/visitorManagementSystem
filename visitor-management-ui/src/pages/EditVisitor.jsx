import { useEffect,useState }
from "react";

import {
 getVisitor,
 updateVisitor
}
from "../api/visitorApi";

import {
 useParams,
 useNavigate
}
from "react-router-dom";

function EditVisitor(){

 const {id} = useParams();

 const navigate =
   useNavigate();

 const [visitor,setVisitor] =
   useState({});

 useEffect(()=>{

   loadVisitor();

 },[]);

 const loadVisitor =
 async()=>{

   const response =
     await getVisitor(id);

   setVisitor(response.data);
 };

 const handleChange=(e)=>{

   setVisitor({

     ...visitor,

     [e.target.name]:
     e.target.value
   });
 };

 const submit=
 async(e)=>{

   e.preventDefault();

   await updateVisitor(
     id,
     visitor
   );

   navigate("/visitors");
 };

 return(

   <div className="container">

     <h2>Edit Visitor</h2>

     <form onSubmit={submit}>

       <input
         name="fullName"
         value={visitor.fullName||""}
         className="form-control mb-3"
         onChange={handleChange}
       />

       <input
         name="email"
         value={visitor.email||""}
         className="form-control mb-3"
         onChange={handleChange}
       />

       <button
         className="btn btn-primary">

         Update

       </button>

     </form>

   </div>
 );
}

export default EditVisitor;