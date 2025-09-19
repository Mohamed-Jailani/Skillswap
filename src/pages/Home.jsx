import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../lib/firebase";
import {
  collection,
  getDocs,
  doc,
  getDoc,
  onSnapshot,
} from "firebase/firestore";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import SwapRequestModal from "@/components/SwapRequestModal";
import MiniSkillCard from "@/components/MiniSkillCard";

export default function LandingPage() {
  const navigate = useNavigate();
  const [user] = useAuthState(auth);
  const [swappers, setSwappers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUserData, setCurrentUserData] = useState(null);
  const [featuredSwapper, setFeaturedSwapper] = useState(null);
  const [selectedSwapper, setSelectedSwapper] = useState(null);
  const [stats, setStats] = useState({
    swapsCompleted: 0,
    skillsListed: 0,
    activeLearners: 0,
  });

  useEffect(() => {
    const fetchSwappers = async () => {
      const querySnapshot = await getDocs(collection(db, "users"));
      const data = querySnapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((doc) => doc.uid !== user?.uid);
      setSwappers(data);
      if (data.length > 0) setFeaturedSwapper(data[0]);
      console.log("Swappers:", data);

      if (user?.uid) {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) setCurrentUserData(docSnap.data());
      }
    };
    fetchSwappers();
  }, [user]);

  useEffect(() => {
    const statsRef = doc(db, "stats", "site");
    const unsubscribe = onSnapshot(statsRef, (docSnap) => {
      if (docSnap.exists()) setStats(docSnap.data());
    });
    return () => unsubscribe();
  }, []);

  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    responsive: [
      { breakpoint: 768, settings: { slidesToShow: 1 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Hero Section */}
      <section className="text-center py-20 px-4 bg-gray-100">
        <h1 className="text-5xl font-bold mb-4">
          Learn Anything. Teach What You Know.
        </h1>
        <p className="text-xl mb-6">
          SkillSwap connects people to exchange skills—no money required.
        </p>
        <div className="flex justify-center gap-4">
          <Button onClick={() => navigate(user ? "/profile" : "/auth")}>
            {user ? "Go to Profile" : "Get Started"}
          </Button>
          <Button variant="outline" onClick={() => navigate("/explore")}>
            Browse Skills
          </Button>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-10">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {["Create Your Profile", "Find a Match", "Swap Skills"].map(
            (title, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    {i + 1}. {title}
                  </h3>
                  <p>
                    {
                      [
                        "List what you can teach & what you want to learn.",
                        "Get paired with someone based on mutual interests.",
                        "Schedule a time, connect, and start learning.",
                      ][i]
                    }
                  </p>
                </CardContent>
              </Card>
            )
          )}
        </div>
      </section>

      {/* Live Stats */}
      <section className="py-16 px-4 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-10">Live Stats</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {Object.entries(stats).map(([key, value]) => (
            <Card key={key}>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold">{value}</h3>
                <p className="text-sm">{key.replace(/([A-Z])/g, " $1")}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Swapper */}
      {featuredSwapper && (
        <section className="py-16 px-4 bg-white text-center">
          <h2 className="text-3xl font-bold mb-6">
            Featured Swapper of the Week
          </h2>
          <Card className="max-w-md mx-auto bg-gray-100">
            <CardContent className="p-6">
              <img
                src={featuredSwapper.imageUrl || "/avatar.png"}
                alt={featuredSwapper.username}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-bold text-xl">{featuredSwapper.username}</h3>
              <p>Teaches: {featuredSwapper.teaches}</p>
              <p>Wants: {featuredSwapper.wants}</p>
              <Button className="mt-3" onClick={() => setIsModalOpen(true)}>
                Swap Now
              </Button>
              <p className="mt-2 text-sm text-gray-500 italic">
                “Inspiring others one swap at a time.”
              </p>
            </CardContent>
          </Card>
        </section>
      )}

      {/* Featured Swappers Carousel */}
      <section className="bg-gray-50 py-16 px-4 overflow-hidden">
        <h2 className="text-3xl font-bold text-center mb-10">
          Featured Swappers
        </h2>
        {swappers.length <= 3 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {swappers.map((user) => (
              <Card key={user.id} className="text-center">
                <CardContent className="p-6">
                  <img
                    src={user.imageUrl || "/avatar.png"}
                    alt={user.username}
                    className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
                  />
                  <h3 className="font-semibold text-lg mb-1">
                    {user.username}
                  </h3>
                  <p className="mb-2">Teaches: {user.teaches}</p>
                  <p className="mb-4">Wants: {user.wants}</p>
                  <Button>Swap Now</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Slider {...carouselSettings}>
            {swappers.map((user) => (
              <div key={user.id} className="px-2">
                <Card className="text-center">
                  <CardContent className="p-6">
                    <img
                      src={user.imageUrl || "/avatar.png"}
                      alt={user.username}
                      className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
                    />
                    <h3 className="font-semibold text-lg mb-1">
                      {user.username}
                    </h3>
                    <p className="mb-2">Teaches: {user.teaches}</p>
                    <p className="mb-4">Wants: {user.wants}</p>
                    <Button>Swap Now</Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </Slider>
        )}
      </section>

      {/* Recently Active Swappers */}
      <section className="py-16 px-4 text-center bg-white">
        <h2 className="text-3xl font-bold mb-6">Recently Active Swappers</h2>
        <div className="flex justify-center flex-wrap gap-6">
          {swappers.slice(0, 6).map((user) => (
            <button
              key={user.id}
              className="flex flex-col items-center focus:outline-none"
              onClick={() => {
                setSelectedSwapper(user);
                setTimeout(() => setSelectedSwapper(null), 8000);
              }}
            >
              <img
                src={user.imageUrl || "/avatar.png"}
                className="w-12 h-12 rounded-full object-cover"
                alt={user.username}
              />
              <span className="text-sm mt-2">{user.username}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 px-4 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-10">Success Stories</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            "I taught someone to play piano and they taught me Japanese. Life changing!",
            "I swapped web dev lessons for photography tips. Best decision ever!",
            "Thanks to SkillSwap, I'm now fluent in Spanish and a decent baker.",
          ].map((text, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <p className="italic">"{text}"</p>
                <p className="mt-4 font-bold">
                  — {["Maya", "Arjun", "Aisha"][i]}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20 bg-white px-4">
        <h2 className="text-3xl font-bold mb-4">
          Start sharing your skills today. It’s free!
        </h2>
        <Button onClick={() => navigate("/explore")}>Join Now</Button>
      </section>



      <SwapRequestModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        recipient={featuredSwapper}
        currentUser={currentUserData}
      />

      {/* Mini SkillCard */}
      {selectedSwapper && (
        <MiniSkillCard
          user={selectedSwapper}
          onClose={() => setSelectedSwapper(null)}
          setIsModalOpen={setIsModalOpen}
        />
      )}
    </div>
  );
}
