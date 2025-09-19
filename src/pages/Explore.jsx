import { useEffect, useState, useRef } from "react";
import { collection, getDocs } from "firebase/firestore";
import SkillCard from "../components/SkillCard";
import { Input } from "../components/ui/input";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../lib/firebase";

const categories = [
  "All",
  "Creative",
  "Tech",
  "Fitness",
  "Music",
  "Languages",
  "Cooking",
  "Uncategorized",
];

const locations = ["All", "Chennai", "Mumbai", "Delhi", "Bangalore", "Other"]; // Example

export default function Explore() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const loaderRef = useRef(null);

  const [user] = useAuthState(auth);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, "users"));
      const usersData = querySnapshot.docs
        .map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            uid: data.uid,
            name: data.username || "Unknown",
            teaches: data.teaches || "N/A",
            wants: data.wants || "N/A",
            imageUrl: data.imageUrl || "/avatar.png",
            category: data.category || "Uncategorized",
            location: data.location || "Other",
          };
        })
        .filter((userData) => userData.uid !== user?.uid);
      setUsers(usersData);
      setLoading(false);
    };

    fetchUsers();
  }, [user]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visibleCount < sortedUsers.length) {
          setVisibleCount((prev) => prev + 6);
        }
      },
      { threshold: 1 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [users, sortBy, searchTerm, selectedCategory, selectedLocation]);

  const filtered = users.filter((user) => {
    const matchesCategory =
      selectedCategory === "All" || user.category === selectedCategory;
    const matchesLocation =
      selectedLocation === "All" || user.location === selectedLocation;
    const matchesSearch =
      user.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
      user.teaches.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
      user.wants.toLowerCase().includes(debouncedSearchTerm.toLowerCase());

    return matchesCategory && matchesSearch && matchesLocation;
  });

  const sortedUsers = [...filtered].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "category") return a.category.localeCompare(b.category);
    return 0; // recent default
  });

  return (
    <div className="px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">Explore Skills</h1>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full border ${
              selectedCategory === cat
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Location + Sort */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto mb-6">
        {/* <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="w-full p-2 rounded border border-gray-300"
        > 
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select> */}
        <div className="max-w-md mx-auto mb-8">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full p-2 rounded border border-gray-300"
          >
            <option value="recent">Recently Joined</option>
            <option value="name">A–Z</option>
            <option value="category">Category</option>
          </select>
        </div>
        {/* Search */}
        <div className="max-w-md mx-auto mb-8">
          <Input
            type="text"
            placeholder="Search by name, skill, or interest..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-gray-200 rounded-lg p-4 animate-pulse space-y-4"
            >
              <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto" />
              <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto" />
              <div className="h-3 bg-gray-300 rounded w-1/2 mx-auto" />
              <div className="h-3 bg-gray-300 rounded w-2/3 mx-auto" />
            </div>
          ))}
        </div>
      ) : sortedUsers.length === 0 ? (
        <p className="text-center text-gray-500">No matches found.</p>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedUsers.slice(0, visibleCount).map((user) => (
              <SkillCard key={user.id} user={user} />
            ))}
          </div>
          {visibleCount < sortedUsers.length && (
            <div ref={loaderRef} className="text-center mt-10 text-gray-400">
              Loading more...
            </div>
          )}
        </>
      )}
    </div>
  );
}
