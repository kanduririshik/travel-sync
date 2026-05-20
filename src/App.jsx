import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Explore from "./pages/Explore";
import Hotels from "./pages/Hotels";
import Activities from "./pages/Activities";
import BudgetPlanner from "./pages/BudgetPlanner";
import SavedTrips from "./pages/SavedTrips";
import PlaceDetails from "./pages/PlaceDetails";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
            <Route
              path="/explore"
              element={
                <ProtectedRoute>
                  <Explore />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hotels"
              element={
                <ProtectedRoute>
                  <Hotels />
                </ProtectedRoute>
              }
            />
            <Route
              path="/activities"
              element={
                <ProtectedRoute>
                  <Activities />
                </ProtectedRoute>
              }
            />
            <Route
              path="/places/:id"
              element={
                <ProtectedRoute>
                  <PlaceDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/budget-planner"
              element={
                <ProtectedRoute>
                  <BudgetPlanner />
                </ProtectedRoute>
              }
            />
            <Route
              path="/saved-trips"
              element={
                <ProtectedRoute>
                  <SavedTrips />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
        <Footer />
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnHover />
      </div>
    </BrowserRouter>
  );
}

export default App;

