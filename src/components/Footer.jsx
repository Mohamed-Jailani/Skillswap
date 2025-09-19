// src/components/Footer.jsx
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t py-8 px-4 text-sm mt-auto w-full">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Links Section */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-gray-700 font-medium text-center">
          <a href="/about" className="hover:underline">About</a>
          <a href="/faqs" className="hover:underline">FAQs</a>
          <a href="/contact" className="hover:underline">Contact</a>
          <a href="/privacy" className="hover:underline">Privacy Policy</a>
          <a href="/terms" className="hover:underline">Terms</a>
        </div>

        {/* Social + Input */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <span className="text-gray-500">Follow us: 🌐 📘 🐦 📸</span>
          <Input
            type="email"
            placeholder="Get SkillSwap updates"
            className="w-60 bg-white"
          />
        </div>
      </div>
    </footer>
  );
}
