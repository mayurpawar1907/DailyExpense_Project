// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSelector } from "react-redux";

import Layout from "./Componets/Layout";
import Login from "./Componets/Login";
import Signup from "./Componets/Signup";
import Sidebar from "./Componets/Sidebar";
import FirstPage from "./Componets/FirstPage";
import AddExpense from "./Componets/AddExpense";
import Calendar from "./Componets/Calendar"

 
 import NotificationPage from "./Componets/Notification";
 
 import ProfilePage from "./Componets/Profile";
 import BillingPage from "./Componets/Billing";
 import DashboardPage from "./Componets/Dashboard";
 import ExpenseGraphPage from "./Componets/Graph";
 import   GoalsPage  from "./Componets/Saving"
 import BankTransactionsPage from "./Componets/Account";
import SavingPlans from "./Componets/SavingPlans";
import MyPlans from "./Componets/MyPlans";
import AddPlan from "./Componets/AddPlans";
import HomePage from "./Componets/HomePage";

import LearnMore from "./Componets/LernMore";
import DetailPage from "./Componets/DetailsPage";
import ExpenseList from "./Componets/ExpenseList";
import BudgetPlanner from "./Componets/Budged";
// ✅ PrivateRoute
function PrivateRoute({ children }) {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  return isLoggedIn ? children : <Navigate to="/" replace />;
  
}

function App() {
  return (
    <>
      {/* ✅ Global Toast Container */}
      <ToastContainer
        position="top-center"
        autoClose={3500}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable={false}
        theme="light"
      />

      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* Public */}
            <Route index element={<FirstPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/add" element={<AddExpense />} />
             <Route path="/calendar" element={<Calendar/>} />
                <Route path="/home" element={<HomePage/>} />
          
            <Route path="/notification" element={<NotificationPage/>} />
            
            <Route path="/profile" element={<ProfilePage/>}/>
            <Route path="/billing" element={<BillingPage/>}/>
            <Route path="/dash"   element={<DashboardPage/>}/>
            <Route path="/taskbudget" element={<ExpenseGraphPage/>}/>
             <Route path="/saving" element={<GoalsPage/>}/>
              <Route path="/banck" element={<BankTransactionsPage/>}/>
                <Route path="/plans" element={<SavingPlans/>}/>
                  <Route path="/myplans" element={<MyPlans/>}/>
                  <Route path="/addplans" element={<AddPlan/>}/>
                      <Route path="/learn" element={<LearnMore/>}/>
                       <Route path="/dashboard/details/:type" element={<DetailPage/>}/>
                       <Route path="/list" element={<ExpenseList/>}/>
                          <Route path="/budge" element={<BudgetPlanner/>}/>

                  
            

            {/* Private */}
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Sidebar />
                </PrivateRoute>
              }
            />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
