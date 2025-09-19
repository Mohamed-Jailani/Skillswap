import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import SwapRequestModal from "./SwapRequestModal";

export default function SkillCard({ user }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (loggedInUser) => {
      if (loggedInUser) {
        const docRef = doc(db, "users", loggedInUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setCurrentUser({ ...docSnap.data(), id: docSnap.id });
        }
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="border p-4 rounded-xl shadow hover:shadow-md transition bg-white flex flex-col items-center text-center">
      <img
        src={user.imageUrl || "/avatar.png"}
        alt={user.name}
        className="w-16 h-16 rounded-full object-cover border mb-3"
      />
      <h3 className="text-lg font-bold mb-1">{user.name}</h3>
      <p className="text-sm text-gray-600">Teaches: {user.teaches}</p>
      <p className="text-sm text-gray-600 mb-4">Wants: {user.wants}</p>
      <button
        className="px-4 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"
        onClick={() => setIsModalOpen(true)}
      >
        Swap Now
      </button>

      <SwapRequestModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        recipient={user}
        currentUser={currentUser} // ✅ Pass full Firestore profile
      />
    </div>
  );
}
