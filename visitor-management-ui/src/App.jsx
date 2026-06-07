import {
 BrowserRouter,
 Routes,
 Route
}
from "react-router-dom";

import Login
from "./pages/Login";

import Visitors
from "./pages/Visitors";

import RegisterVisitor
from "./pages/RegisterVisitor";

import EditVisitor
from "./pages/EditVisitor";

import ScheduleVisit
from "./pages/ScheduleVisit";

import Visits
from "./pages/Visits";

import HostApproval from "./pages/HostApproval";

import CheckIn from "./pages/CheckIn";
import CheckOut from "./pages/CheckOut";
import ApprovedVisits
from "./pages/ApprovedVisits";
import Dashboard from "./pages/Dashboard";
import VisitorDetails 
from "./pages/VisitorDetails";
import Users from "./pages/Users";
import CreateUser from "./pages/CreateUser";
import EditUser
from "./pages/EditUser";
import AuditLogs from "./pages/AuditLogs";
import PrivateRoute from "./modules/PrivateRoute";

function App(){

 return(

  <BrowserRouter>

   <Routes>

    <Route
      path="/"
      element={<Login/>}
    />

<Route
    path="/dashboard"
    element={
        <PrivateRoute>
            <Dashboard />
        </PrivateRoute>
    }
/>

<Route
    path="/users"
    element={
        <PrivateRoute>
            <Users />
        </PrivateRoute>
    }
/>

    <Route
      path="/visitors"
      element={
       <PrivateRoute><Visitors/></PrivateRoute>}
    />

    <Route
      path="/visitors/new"
      element={ <PrivateRoute><RegisterVisitor/></PrivateRoute>}
    />

    {/* <Route
      path="/visitors/details/:id"
      element={<VisitorDetails/>}
    /> */}

    <Route
      path="/visitors/edit/:id"
      element={
        <PrivateRoute>
          <RegisterVisitor/>
          <EditVisitor/>
        </PrivateRoute>
      }
    />

    <Route
    path="/schedule-visit"
    element={
        <PrivateRoute>
            <ScheduleVisit />
        </PrivateRoute>
    }
    />

    <Route
        path="/visits"
        element={
            <PrivateRoute>
                <Visits />
            </PrivateRoute>
        }
    />

    <Route
    path="/host-approvals"
    element={
        <PrivateRoute>
            <HostApproval />
        </PrivateRoute>
    }
/>

<Route
    path="/check-in"
    element={
        <PrivateRoute>
            <CheckIn />
        </PrivateRoute>
    }
/>

<Route
    path="/check-out"
    element={
        <PrivateRoute>
            <CheckOut />
        </PrivateRoute>
    }
/>

<Route
    path="/approved-visits"
    element={
        <PrivateRoute>
            <ApprovedVisits />
        </PrivateRoute>
    }
/>

<Route
    path="/users"
    element={
        <PrivateRoute>
            <Users />
        </PrivateRoute>
    }
/>

<Route
    path="/users/new"
    element={
        <PrivateRoute>
            <CreateUser />
        </PrivateRoute>
    }
/>

<Route
    path="/users/edit/:id"
    element={
        <PrivateRoute>
            <EditUser />
        </PrivateRoute>
    }
/>

<Route
    path="/audit-logs"
    element={
        <PrivateRoute>
            <AuditLogs />
        </PrivateRoute>
    }
/>

   </Routes>

  </BrowserRouter>
 );
}

export default App;