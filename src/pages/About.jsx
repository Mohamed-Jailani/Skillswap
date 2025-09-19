import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();
  const [showImageModal, setShowImageModal] = useState(false);

  return (
    <div className="pt-20 pb-12 px-4 max-w-4xl mx-auto text-gray-800">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-10">About SkillSwap</h1>

      {/* Mission */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
        <p>
          SkillSwap is built on a simple idea — people teaching people. We aim
          to empower individuals to share their knowledge and passions through a
          platform that removes financial barriers and replaces them with
          collaboration and curiosity.
        </p>
      </section>

      {/* How It Works */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">How It Works</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>Create your profile and list your teach/learn preferences.</li>
          <li>Explore and find matching users.</li>
          <li>Send a swap request and agree on a time.</li>
          <li>Start learning and teaching—together!</li>
        </ul>
      </section>

      {/* Values */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">What We Value</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>🌍 Inclusivity – Everyone is welcome.</li>
          <li>🤝 Respect – We grow by lifting each other up.</li>
          <li>💡 Curiosity – Every question matters.</li>
          <li>🎯 Collaboration – We’re learners and mentors, not masters.</li>
        </ul>
      </section>

      {/* Testimonials */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">What Our Users Say</h2>
        <blockquote className="italic border-l-4 border-blue-400 pl-4 mb-4">
          “I taught photography in exchange for Spanish lessons — now I’m fluent
          and my Instagram’s poppin’!”
          <br />— Lina, Barcelona
        </blockquote>
        <blockquote className="italic border-l-4 border-green-400 pl-4">
          “Met amazing people while learning guitar and sharing my yoga skills.
          This community rocks.”
          <br />— Ravi, Bengaluru
        </blockquote>
      </section>

      {/* CTA */}
      <section className="text-center my-12">
        <h3 className="text-xl font-semibold mb-4">
          Ready to start your skill journey?
        </h3>
        <Button onClick={() => navigate("/explore")}>Explore Swaps</Button>
      </section>

      {/* Meet the Creator */}
      <section className="mt-10 border-t pt-10">
        <h2 className="text-2xl font-bold mb-6">Meet the Creator</h2>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Profile Image */}
          <div className="relative">
            <img
              src="/me.jpg"
              alt="Mohamed Jailani"
              className="w-24 h-24 rounded-full object-cover border cursor-pointer transition hover:scale-105"
              onClick={() => setShowImageModal(true)}
            />
            {/* Image Modal */}
            {showImageModal && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
                onClick={() => setShowImageModal(false)}
              >
                <img
                  src="/me.jpg"
                  alt="Full View"
                  className="max-w-[90vw] max-h-[90vh] rounded-lg border-4 border-white shadow-lg"
                />
              </div>
            )}
          </div>

          {/* Creator Info */}
          <div className="text-left">
            <p className="text-lg font-semibold">Mohamed Jailani</p>
            <p className="text-sm text-gray-500">
              Founder of Mizah IT Solutions
            </p>
            <p className="text-sm text-gray-500 mb-3">Founder and Developer of SkillSwap</p>
            <p className="text-sm leading-relaxed text-gray-700 mb-3">
              I'm a passionate developer on a mission to make peer-to-peer
              learning accessible, fun, and free. SkillSwap is my way of helping
              people grow together by sharing what they love.
            </p>
            <p className="text-sm text-gray-500 mb-2">Want to get in touch?</p>
            <Button asChild>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mizahitsolutions@gmail.com&su=Let's Connect&body=Hi Creator,%0AI visited SkillSwap and would love to connect with you!"
                target="_blank"
                rel="noopener noreferrer"
              >
                📬 Contact Me
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
