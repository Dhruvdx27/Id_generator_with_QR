import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { Form, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Forminput from "../components/Forminput";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    localStorage.removeItem("authUser");
    navigate("/login");
    toast.success("logout successful", {
      position: "top-right",
      style: {
        background: "gold",
        color: "black",
        boxShadow: "0 0 20px rgba(20,184,166,0.8)",
      },
    });
  };

  return (
    <>
      <div className="h-screen w-full bg-black  text-yellow-400">
        <div className="w-full h-18 flex items-center justify-between px-4 py-4">
          <h1 className="text-3xl font-bold text-yellow-500">Welcome to Dashboard 🎉</h1>
          <button
            onClick={handleLogout}
            className="mt-5 px-5 py-2 bg-yellow-400 text-black font-bold rounded hover:scale-105 transition"
          >
            Logout
          </button>
        </div>
        <Forminput/>
      </div>

    </>
  );
};

export default Dashboard;
