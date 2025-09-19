import { useEffect, useRef, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import {
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-hot-toast";

import { auth, db } from "../lib/firebase";
import { uploadToCloudinary } from "../lib/uploadToCloudinary";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Auth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState(0);

  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
    confirm: "",
    image: null,
    preview: null,
  });
  const [error, setError] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const refs = {
    email: useRef(),
    username: useRef(),
    password: useRef(),
    confirm: useRef(),
    image: useRef(),
  };

  useEffect(() => {
    const fieldOrder = ["email", "username", "password", "confirm"];
    const currentField = fieldOrder[step];
    refs[currentField]?.current?.focus();
  }, [step]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (step < 3) return setStep((prev) => prev + 1);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setForm({ ...form, image: file, preview: URL.createObjectURL(file) });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLogin) {
      if (
        !form.email ||
        !form.username ||
        !form.password ||
        !form.confirm
      ) return setError("Please fill in all fields.");

      if (form.password !== form.confirm)
        return setError("Passwords do not match.");
    }

    try {
      if (isLogin) {
        const email = await resolveUsernameOrEmail(form.email);
        await signInWithEmailAndPassword(auth, email, form.password);
        toast.success("Welcome back!");
        navigate("/");
      } else {
        const { user } = await createUserWithEmailAndPassword(
          auth,
          form.email,
          form.password
        );

        let imageUrl = "";
        if (form.image) {
          imageUrl = await uploadToCloudinary(form.image);
        }

        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          email: form.email,
          username: form.username,
          imageUrl,
        });

        localStorage.setItem("newUser", "true");
        toast.success("Account created!");
        navigate("/profile");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const resolveUsernameOrEmail = async (input) => {
    if (input.includes("@")) return input;
    const q = query(collection(db, "users"), where("username", "==", input));
    const snapshot = await getDocs(q);
    if (snapshot.empty) throw new Error("Username not found.");
    return snapshot.docs[0].data().email;
  };

  const steps = [
    <Input
      key="email"
      ref={refs.email}
      name="email"
      type="email"
      placeholder="Email"
      value={form.email}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      required
    />,
    <Input
      key="username"
      ref={refs.username}
      name="username"
      placeholder="Username"
      value={form.username}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      required
    />,
    <div className="relative">
      <Input
        ref={refs.password}
        name="password"
        type={showPwd ? "text" : "password"}
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        required
      />
      <span
        className="absolute right-3 top-2/4 transform -translate-y-1/2 cursor-pointer"
        onClick={() => setShowPwd(!showPwd)}
      >
        {showPwd ? <FaEyeSlash /> : <FaEye />}
      </span>
    </div>,
    <div className="relative">
      <Input
        ref={refs.confirm}
        name="confirm"
        type={showConfirm ? "text" : "password"}
        placeholder="Confirm Password"
        value={form.confirm}
        onChange={handleChange}
        required
      />
      <span
        className="absolute right-3 top-2/4 transform -translate-y-1/2 cursor-pointer"
        onClick={() => setShowConfirm(!showConfirm)}
      >
        {showConfirm ? <FaEyeSlash /> : <FaEye />}
      </span>
    </div>,
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          {isLogin ? "Welcome Back 👋" : "Join SkillSwap 🚀"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isLogin ? (
            <>
              <Input
                name="email"
                placeholder="Email or Username"
                value={form.email}
                onChange={handleChange}
                required
              />
              <div className="relative">
                <Input
                  name="password"
                  type={showPwd ? "text" : "password"}
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
                <span
                  className="absolute right-3 top-2/4 transform -translate-y-1/2 cursor-pointer"
                  onClick={() => setShowPwd(!showPwd)}
                >
                  {showPwd ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </>
          ) : (
            <>
              {steps[step]}
              {step === 3 && (
                <>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    ref={refs.image}
                  />
                  {form.preview && (
                    <img
                      src={form.preview}
                      className="w-16 h-16 rounded-full mx-auto object-cover mt-2"
                      alt="preview"
                    />
                  )}
                </>
              )}
            </>
          )}

          {error && <p className="text-red-600 text-sm text-center">{error}</p>}
          <Button type="submit" className="w-full">
            {isLogin ? "Login" : step === 3 ? "Sign Up" : "Next"}
          </Button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setStep(0);
              setForm({
                email: "",
                username: "",
                password: "",
                confirm: "",
                image: null,
                preview: null,
              });
              setError("");
            }}
            className="text-indigo-600 hover:underline"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}
