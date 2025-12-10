import React, { useEffect, useState, useRef } from "react";
import {
    signInWithPhoneNumber,
    RecaptchaVerifier,
    signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();
    const [method, setMethod] = useState("phone");
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [confirmationResult, setConfirmationResult] = useState(null);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const recaptchaRef = useRef(null);

    // ✅ Correct reCAPTCHA setup (Firebase v9+ syntax)
    useEffect(() => {
        const initRecaptcha = () => {
            const container = document.getElementById("recaptcha-container");
            if (!container) {
                console.warn("⏳ Waiting for recaptcha-container...");
                setTimeout(initRecaptcha, 300);
                return;
            }

            if (recaptchaRef.current) {
                console.log("✅ reCAPTCHA already initialized");
                return;
            }

            try {
                console.log("⚙️ Initializing reCAPTCHA...");
                recaptchaRef.current = new RecaptchaVerifier(
                    auth, // ✅ v9 syntax: first param = auth instance
                    "recaptcha-container", // ✅ second = container ID
                    {
                        size: "invisible",
                        callback: (response) => {
                            console.log("✅ reCAPTCHA verified:", response);
                        },
                        "expired-callback": () => {
                            console.warn("⚠️ reCAPTCHA expired");
                        },
                    }
                );

                recaptchaRef.current.render().then((widgetId) => {
                    console.log("🎯 reCAPTCHA ready, widgetId:", widgetId);
                });
            } catch (err) {
                console.error("❌ reCAPTCHA init error:", err);
            }
        };

        initRecaptcha();
    }, []);

    const getAppVerifier = () => {
        if (!recaptchaRef.current) {
            toast.error("⚠️ reCAPTCHA not initialized. Try reloading.", {
                position: "top-right",
                style: {
                    background: "gold",
                    color: "black",
                    boxShadow: "0 0 20px rgba(20,184,166,0.8)",
                },
            });
            throw new Error("RecaptchaVerifier not initialized");
        }
        return recaptchaRef.current;
    };

    const sendOtp = async () => {
        if (!/^\d{10}$/.test(phone)) {
            toast.error("Enter valid 10-digit phone number");
            return;
        }

        setLoading(true);
        try {
            const appVerifier = getAppVerifier();
            console.log("📤 Sending OTP to:", phone);
            const result = await signInWithPhoneNumber(auth, "+91" + phone, appVerifier);
            setConfirmationResult(result);
            toast.success("✅ OTP sent successfully!", {
                position: "top-right",
                style: {
                    background: "gold",
                    color: "black",
                    boxShadow: "0 0 20px rgba(20,184,166,0.8)",
                },
            });
        } catch (error) {
            console.error("❌ sendOtp error:", error);
            toast.error(error.message || "Failed to send OTP", {
                position: "top-right",
                style: {
                    background: "gold",
                    color: "black",
                    boxShadow: "0 0 20px rgba(20,184,166,0.8)",
                },
            });
        } finally {
            setLoading(false);
        }
    };

    const verifyOtp = async () => {
        if (!confirmationResult) return toast.error("No OTP request found!");
        setLoading(true);
        try {
            await confirmationResult.confirm(otp);
            const user = auth.currentUser; // ✅ get logged-in user
            localStorage.setItem("authUser", JSON.stringify(user)); // ✅ store locally
            navigate("/dashboard");
            toast.success("🎉 Login successful!", {
                position: "top-right",
                style: {
                    background: "gold",
                    color: "black",
                    boxShadow: "0 0 20px rgba(20,184,166,0.8)",
                },
            });
            setTimeout(() => navigate("/dashboard"), 1500);
        } catch (error) {
            console.error("❌ verifyOtp error:", error);
            toast.error("Invalid OTP. Try again.", {
                position: "top-right",
                style: {
                    background: "gold",
                    color: "black",
                    boxShadow: "0 0 20px rgba(20,184,166,0.8)",
                },
            });
        } finally {
            setLoading(false);
        }
    };

    const handleEmailLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            const user = auth.currentUser;
            localStorage.setItem("authUser", JSON.stringify(user));
            navigate("/dashboard");
            toast.success("Welcome back!", {
                position: "top-right",
                style: {
                    background: "gold",
                    color: "black",
                    boxShadow: "0 0 20px rgba(20,184,166,0.8)",
                },
            });
            setTimeout(() => navigate("/dashboard"), 1500);
        } catch (error) {
            console.error("❌ Email login error:", error);
            toast.error(error.message || "Email login failed", {
                position: "top-right",
                style: {
                    background: "gold",
                    color: "black",
                    boxShadow: "0 0 20px rgba(20,184,166,0.8)",
                },
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full h-screen bg-black flex flex-col items-center justify-start gap-10 overflow-hidden p-2">
            <div className="w-full h-10 flex items-center justify-center gap-2">
                <img
                    className="h-8 sm:h-10"
                    src="https://ik.imagekit.io/sheryians/light-logo_lNzGXRRlQ.png"
                    alt=""
                />
                <h1 className="text-3xl text-white font-[heading] border-b-2 inline-block border-yellow-400 pb-1">
                    Sheryians
                </h1>
            </div>

            <div className="relative w-[90%] sm:w-[60%] md:w-[40%] lg:w-[30%] h-[70%] rounded-2xl border border-teal-400/50 shadow-[0_0_10px_2px_rgba(20,184,166,0.5)] hover:shadow-[0_0_20px_5px_rgba(20,184,166,0.5)] transition duration-300 overflow-hidden backdrop-blur-sm p-4">
                <img
                    src="https://ik.imagekit.io/sheryians/light-logo_lNzGXRRlQ.png"
                    alt="background"
                    className="absolute inset-0 w-full h-full object-cover opacity-30 blur-sm"
                />

                <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center p-4 gap-4">
                    <h1 className="text-4xl font-bold text-yellow-500 drop-shadow-[0_0_10px_rgba(20,184,166,0.6)]">
                        Login
                    </h1>
                    <p className="text-teal-300 text-sm text-center opacity-80">
                        Choose a login method
                    </p>

                    <div className="flex gap-4 mt-2">
                        <button
                            onClick={() => setMethod("phone")}
                            className={`px-4 py-1 rounded-md font-bold ${method === "phone"
                                ? "bg-teal-400 text-black"
                                : "bg-transparent border border-teal-400 text-teal-300"
                                }`}
                        >
                            Phone
                        </button>
                        <button
                            onClick={() => setMethod("email")}
                            className={`px-4 py-1 rounded-md font-bold ${method === "email"
                                ? "bg-yellow-400 text-black"
                                : "bg-transparent border border-yellow-400 text-yellow-300"
                                }`}
                        >
                            Email
                        </button>
                    </div>

                    {/* PHONE LOGIN */}
                    {method === "phone" && (
                        <div className="flex flex-col items-center gap-3 mt-4 w-full">
                            <div className="flex items-center justify-center w-[80%] border border-teal-500 rounded-md overflow-hidden bg-transparent">
                                <span className="px-3 text-teal-400 font-bold select-none">+91</span>
                                <input
                                    type="tel"
                                    placeholder="Enter phone number"
                                    value={phone}
                                    onChange={(e) => {
                                        const num = e.target.value.replace(/^\+?91|\s+/g, "");
                                        setPhone(num);
                                    }}
                                    maxLength="10"
                                    className="flex-1 p-2 bg-transparent text-teal-400 placeholder:text-teal-400/40 text-center focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
                                />
                            </div>

                            {confirmationResult ? (
                                <>
                                    <input
                                        type="text"
                                        placeholder="Enter OTP"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        className="w-[80%] p-2 rounded-md bg-transparent border border-yellow-500 text-yellow-400 placeholder:text-yellow-400/40 text-center focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
                                    />
                                    <button
                                        onClick={verifyOtp}
                                        disabled={loading}
                                        className="w-[60%] py-2 bg-gradient-to-r from-yellow-400 to-teal-400 text-black font-bold rounded-md hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(20,184,166,0.6)]"
                                    >
                                        {loading ? "Verifying..." : "Verify OTP"}
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={sendOtp}
                                    disabled={loading}
                                    className="w-[60%] py-2 bg-gradient-to-r from-teal-400 to-yellow-400 text-black font-bold rounded-md hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(20,184,166,0.6)]"
                                >
                                    {loading ? "Sending..." : "Send OTP"}
                                </button>
                            )}
                        </div>
                    )}

                    {/* EMAIL LOGIN */}
                    {method === "email" && (
                        <form
                            onSubmit={handleEmailLogin}
                            className="flex flex-col items-center gap-3 mt-4 w-full"
                        >
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-[80%] p-2 rounded-md bg-transparent border border-teal-500 text-teal-400 placeholder:text-teal-400/40 text-center"
                            />
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-[80%] p-2 rounded-md bg-transparent border border-yellow-500 text-yellow-400 placeholder:text-yellow-400/40 text-center"
                            />
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-[60%] py-2 bg-gradient-to-r from-yellow-400 to-teal-400 text-black font-bold rounded-md"
                            >
                                {loading ? "Logging in..." : "Login"}
                            </button>
                        </form>
                    )}

                    <p className="text-xs text-teal-400 mt-4 opacity-60">
                        Don’t have an account?{" "}
                        <span
                            onClick={() => navigate("/register")}
                            className="text-yellow-400 cursor-pointer hover:underline"
                        >
                            Register here
                        </span>
                    </p>
                </div>
            </div>

            <div id="recaptcha-container"></div>
        </div>
    );
};

export default Login;
