import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function Navbar() {
  const logo = "/logowobg.png";
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const docRef = doc(db, "users", firebaseUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserData(docSnap.data());
        }
      } else {
        setUserData(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <header className="bg-white shadow sticky top-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="SkillSwap Logo" className="h-9 w-9" />
          <span className="text-xl font-bold text-gray-800">SkillSwap</span>
        </Link>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2"
            viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium items-center">
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          {user ? (
            <>
              <Link to="/profile">Profile</Link>
              <Link to="/inbox">Inbox</Link>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 font-medium">
                  {userData?.username}
                </span>
                <img
                  src={userData?.imageUrl || "/avatar.png"}
                  alt="avatar"
                  className="w-8 h-8 rounded-full object-cover border"
                />
                <button onClick={handleLogout} className="text-sm text-red-500 hover:underline">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <Link to="/auth">Login</Link>
          )}
        </nav>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="md:hidden mt-4 space-y-4 text-gray-700 font-medium flex flex-col items-start px-2">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/explore" onClick={() => setMenuOpen(false)}>Explore</Link>

          {user ? (
            <>
              <Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
              <Link to="/inbox" onClick={() => setMenuOpen(false)}>Inbox</Link>
              <div className="flex items-center gap-3 mt-2">
                <img
                  src={userData?.imageUrl || "/avatar.png"}
                  alt="avatar"
                  className="w-8 h-8 rounded-full object-cover border"
                />
                <span className="text-sm font-medium">{userData?.username}</span>
              </div>
              <button onClick={handleLogout} className="text-sm text-red-500 mt-2">
                Logout
              </button>
            </>
          ) : (
            <Link to="/auth" onClick={() => setMenuOpen(false)}>Login</Link>
          )}
        </nav>
      )}
    </header>
  );
}
