import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useAuthState } from "react-firebase-hooks/auth";
import {
  addDoc,
  collection,
  serverTimestamp,
  increment,
  updateDoc,
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore";
import { auth, db } from "../lib/firebase";
import { useState } from "react";
import { toast } from "react-hot-toast";

export default function SwapRequestModal({ open, onClose, recipient, currentUser }) {
  const [user] = useAuthState(auth);
  const [message, setMessage] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!user || !recipient || !currentUser) {
      toast.error("Missing user information.");
      return;
    }

    if (!currentUser.teaches || !recipient.teaches) {
      toast.error("Both users must have defined skills.");
      return;
    }

    if (!time) {
      toast.error("Please select a preferred time.");
      return;
    }

    setLoading(true);

    try {
      // Submit swap request
      await addDoc(collection(db, "swapRequests"), {
        fromUserId: currentUser.uid,
        toUserId: recipient.uid || recipient.id,
        fromSkill: currentUser.teaches,
        toSkill: recipient.teaches,
        message,
        preferredTime: time,
        status: "pending",
        timestamp: serverTimestamp(),
      });

      // Update stats safely
      const statsRef = doc(db, "stats", "site");
      const statsSnap = await getDoc(statsRef);

      if (statsSnap.exists()) {
        await updateDoc(statsRef, {
          swapsCompleted: increment(1),
        });
      } else {
        await setDoc(statsRef, {
          swapsCompleted: 1,
          skillsListed: 0,
          activeLearners: 0,
        });
      }

      toast.success("Swap request sent!");
      setMessage("");
      setTime("");
      onClose();
    } catch (err) {
      console.error("Swap request failed:", err);
      toast.error("Failed to send request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="space-y-4">
        <DialogHeader>
          <DialogTitle>Send Swap Request</DialogTitle>
          <DialogDescription>
            You’re offering <strong>{currentUser?.teaches}</strong> and requesting{" "}
            <strong>{recipient?.teaches}</strong>.
          </DialogDescription>
        </DialogHeader>

        <Input
          type="datetime-local"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        />

        <Textarea
          placeholder="Optional message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSend} disabled={loading}>
            {loading ? "Sending..." : "Send Request"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
