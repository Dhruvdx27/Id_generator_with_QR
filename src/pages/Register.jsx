import React, { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { app } from "../firebase";
import { toast } from "react-toastify"; 

const Register = () => {
  const auth = getAuth(app);
  const db = getFirestore(app);
  const navigate = useNavigate();

  const [formdata, setFormdata] = useState({
    name: "",
    email: "",
    password: "",
    batch: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormdata({ ...formdata, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (formdata.password.length < 6) {
      toast.error("Password should be at least 6 characters long.", {
        position: "top-right",
        style: {
          backgroundColor: "#FFD700", // golden
          color: "black",
          boxShadow: "0 0 20px rgba(20, 184, 166, 0.7)", // teal glow
          borderRadius: "10px",
          fontWeight: "600",
        },
      });
      setLoading(false);
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formdata.email,
        formdata.password
      );
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        ...formdata,
        role: "user",
        approved: false,
        createdAt: new Date().toISOString(),
      });

      toast.success("✅ Request sent! Wait for admin approval...", {
        position: "top-right",
        style: {
          backgroundColor: "#FFD700",
          boxShadow: "0 0 25px rgba(20, 184, 166, 0.6)",
          color: "black",
          borderRadius: "10px",
          fontWeight: "600",
        },
        autoClose: 3000,
        onClose: () => navigate("/login"),
      });
    } catch (err) {
      console.error(err);
      toast.error(err.message, {
        position: "top-right",
        style: {
          backgroundColor: "#FFD700",
          boxShadow: "0 0 25px rgba(255, 77, 77, 0.7)",
          color: "black",
          borderRadius: "10px",
          fontWeight: "600",
        },
      });
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="w-full h-screen bg-black flex flex-col gap-15 items-center justify-start relative overflow-hidden p-2">
      {/* Top Header */}
      <div className="w-full h-10 flex items-center justify-center gap-2 overflow-hidden">
        <img
          className="h-8 sm:h-10"
          src="https://ik.imagekit.io/sheryians/light-logo_lNzGXRRlQ.png"
          alt=""
        />
        <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-[heading] border-b-2 inline-block border-yellow-400 pb-1">
          Sheryians
        </h1>
      </div>

      {/* Main glass container */}
      <div className="relative w-[90%] sm:w-[60%] md:w-[40%] lg:w-[30%] h-[70%] rounded-2xl border border-teal-400/50 shadow-[0_0_10px_2px_rgba(20,184,166,0.5)] hover:shadow-[0_0_20px_5px_rgba(20,184,166,0.5)] transition duration-300 overflow-hidden backdrop-blur-sm p-4">
        {/* Background Image */}
        <img
          src="https://ik.imagekit.io/sheryians/light-logo_lNzGXRRlQ.png"
          alt="Lion"
          className="absolute inset-0 w-full h-full object-cover opacity-30 blur-sm"
        />

        {/* Foreground glass overlay */}
        <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center p-4 sm:p-1 md:p-2 lg:p-4 sm:gap-2 md:gap-3 lg:gap-4">
          {/* Header */}
          <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-500 bg-clip-text drop-shadow-[0_0_8px_rgba(20,184,166,0.6)]">
            Claim Your Badge
          </h1>
          <p className="text-teal-300 text-sm tracking-wide text-center opacity-80">
            Join the official Sheryians badge system
          </p>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="w-full flex flex-col items-center gap-4 mt-4"
          >
            {["name", "email", "password", "batch", "phone"].map((field, i) => (
              <input
                key={i}
                required
                type={field === "password" ? "password" : "text"}
                name={field}
                value={formdata[field]}
                onChange={handleChange}
                placeholder={
                  field === "batch"
                    ? "Batch (e.g., FS-32)"
                    : field === "phone"
                    ? "Phone Number"
                    : field.charAt(0).toUpperCase() + field.slice(1)
                }
                className="w-[90%] p-2 rounded-md bg-transparent border border-teal-500 text-teal-400 placeholder:text-teal-400/40 text-center focus:outline-none focus:ring-2 focus:ring-teal-400 focus:shadow-[0_0_10px_rgba(20,184,166,0.6)] transition duration-300"
              />
            ))}

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-[60%] py-2 mt-2 font-bold text-black rounded-md
                bg-gradient-to-r from-teal-400 via-yellow-400 to-amber-500
                shadow-[0_0_25px_3px_rgba(20,184,166,0.6)]
                hover:shadow-[0_0_40px_8px_rgba(212,175,55,0.9)]
                hover:scale-105 active:scale-95 transition-all duration-300"
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          {/* Footer */}
          <p className="text-xs text-teal-400 mt-4 opacity-60">
            Already registered?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-yellow-400 cursor-pointer hover:underline"
            >
              Login here
            </span>
          </p>
        </div>
      </div>
    </div>
  );    
};

export default Register;
