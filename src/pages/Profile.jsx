import { useEffect, useState } from "react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, updateDoc, increment } from "firebase/firestore";
import { auth, db } from "../lib/firebase";
import { uploadToCloudinary } from "../lib/uploadToCloudinary";
import { toast } from "react-hot-toast";

const categories = [
  "Creative", "Tech", "Fitness", "Music", "Languages", "Cooking"
];

export default function Profile() {
  const [editMode, setEditMode] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [userData, setUserData] = useState(null);
  const [form, setForm] = useState({
    name: "", teaches: "", wants: "", bio: "", imageUrl: "", category: ""
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const isNew = localStorage.getItem("newUser") === "true";
        setEditMode(isNew);
        setShowWelcome(isNew);

        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setForm({
            name: data.username || "",
            teaches: data.teaches || "",
            wants: data.wants || "",
            bio: data.bio || "",
            imageUrl: data.imageUrl || "",
            category: data.category || ""
          });
          setPreview(data.imageUrl);
          setUserData(user);
          console.log("User data:", data);
          
        }

        localStorage.removeItem("newUser"); // only show once
      }
    });
    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    } else {
      toast.error("Please upload a valid image file.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let imageUrl = form.imageUrl;
      if (image) {
        imageUrl = await uploadToCloudinary(image);
      }

      await updateDoc(doc(db, "users", userData.uid), {
        username: form.name,
        teaches: form.teaches,
        wants: form.wants,
        bio: form.bio,
        imageUrl,
        category: form.category
      });

      if (form.teaches || form.wants) {
        await updateDoc(doc(db, "stats", "site"), {
          skillsListed: increment(1)
        });
      }

      toast.success("Profile updated successfully!");
      setEditMode(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update profile");
    }
  };

  if (!userData) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="pt-4 px-4 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Profile</h1>

      {showWelcome && (
        <div className="text-center bg-green-100 border border-green-400 text-green-800 rounded p-4 mb-6">
          🎉 Welcome to SkillSwap! Start by completing your profile below.
        </div>
      )}

      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-6 space-y-4">
          <div className="flex flex-col items-center">
            <img
              src={preview || "/avatar.png"}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border"
            />
          </div>

          {editMode ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <Input
                name="teaches"
                placeholder="What can you teach?"
                value={form.teaches}
                onChange={handleChange}
                required
              />
              <Input
                name="wants"
                placeholder="What do you want to learn?"
                value={form.wants}
                onChange={handleChange}
                required
              />
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full p-3 rounded border border-gray-300"
                required
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <textarea
                name="bio"
                placeholder="Short bio..."
                value={form.bio}
                onChange={handleChange}
                className="w-full p-3 rounded border border-gray-300"
                rows={4}
              />
              <label className="block text-sm font-medium text-gray-700">
                Upload Profile Image
              </label>
              <Input type="file" accept="image/*" onChange={handleImageChange} />
              <div className="flex gap-4 justify-end">
                <Button type="button" variant="outline" onClick={() => setEditMode(false)}>
                  Cancel
                </Button>
                <Button type="submit">Save</Button>
              </div>
            </form>
          ) : (
            <>
              <p><strong>Name:</strong> {form.name}</p>
              <p><strong>Teaches:</strong> {form.teaches}</p>
              <p><strong>Wants:</strong> {form.wants}</p>
              <p><strong>Category:</strong> {form.category}</p>
              <p><strong>Bio:</strong> {form.bio}</p>
              <Button onClick={() => setEditMode(true)}>Edit Profile</Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
