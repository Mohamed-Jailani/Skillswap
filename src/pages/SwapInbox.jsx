import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  query,
  where,
  updateDoc,
  doc,
  getDoc
} from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { db, auth } from "../lib/firebase";
import { Button } from "../components/ui/button";

export default function SwapInbox() {
  const [user] = useAuthState(auth);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "swapRequests"), where("toUserId", "==", user.uid));
    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const data = await Promise.all(
        snapshot.docs.map(async (docSnap) => {
          const request = { id: docSnap.id, ...docSnap.data() };

          // Fetch sender profile
          const senderRef = doc(db, "users", request.fromUserId);
          const senderSnap = await getDoc(senderRef);
          if (senderSnap.exists()) {
            const senderData = senderSnap.data();
            request.senderName = senderData.username || "Unknown";
            request.senderImage = senderData.imageUrl || "/avatar.png";
          }

          return request;
        })
      );

      setRequests(data);
    });

    return () => unsubscribe();
  }, [user]);

  const handleUpdateStatus = async (id, status) => {
    try {
      const requestRef = doc(db, "swapRequests", id);
      await updateDoc(requestRef, { status });
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  if (!user) return <p className="text-center py-20">Login to view swap requests</p>;

  return (
    <div className="pt-24 px-4 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Swap Requests</h1>

      {requests.length === 0 ? (
        <p className="text-center text-gray-500">No swap requests yet.</p>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <div key={req.id} className="bg-white shadow p-4 rounded-md border">
              <div className="flex items-center gap-3 mb-2">
                <img
                  src={req.senderImage}
                  alt={req.senderName}
                  className="w-10 h-10 rounded-full object-cover border"
                />
                <p className="font-semibold">{req.senderName}</p>
              </div>
              <p className="text-sm text-gray-600">Wants: {req.toSkill}</p>
              <p className="text-sm text-gray-600">Offers: {req.fromSkill}</p>
              <p className="text-sm text-gray-600 mb-2">Message: {req.message || "(no message)"}</p>
              <p className="text-xs text-gray-400 mb-2">Status: {req.status}</p>
              {req.status === "pending" && (
                <div className="flex gap-2">
                  <Button onClick={() => handleUpdateStatus(req.id, "accepted")}>Accept</Button>
                  <Button variant="outline" onClick={() => handleUpdateStatus(req.id, "declined")}>Decline</Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
