// src/pages/PrivacyPolicy.jsx

import React from "react";

export default function PrivacyPolicy() {
  return (
    <div className="pt-24 px-4 max-w-3xl mx-auto text-gray-800">
      <h1 className="text-3xl font-bold mb-6">📄 Privacy Policy</h1>
      <p className="mb-4 text-sm text-gray-500">Effective Date: April 18, 2025</p>

      <p className="mb-4">
        At <strong>SkillSwap</strong>, your privacy is important to us. This Privacy Policy explains how we collect, use,
        and protect your personal information when you use our website or services.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Information We Collect</h2>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li><strong>Personal Information:</strong> Name, email, profile photo, skills, and bio.</li>
        <li><strong>Authentication Data:</strong> Firebase email, UID, and login info.</li>
        <li><strong>Communication Content:</strong> Messages or swap requests sent via the platform.</li>
        <li><strong>Usage Data:</strong> Page views, clicks, browser/device info (collected automatically).</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. How We Use Your Information</h2>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>To create and manage your SkillSwap profile.</li>
        <li>To facilitate skill exchange between users.</li>
        <li>To personalize your experience on our platform.</li>
        <li>To send notifications or updates related to your account or activity.</li>
        <li>To respond to support requests or feedback.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Data Sharing & Disclosure</h2>
      <p className="mb-4">
        We <strong>do not sell</strong> your personal data. We only share it when:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>Required by law or legal process.</li>
        <li>Needed to prevent fraud or enforce platform rules.</li>
        <li>Using trusted services like Firebase and EmailJS to operate the platform.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Data Security</h2>
      <p className="mb-4">
        We store data using trusted providers (e.g., Firebase, Cloudinary) with encryption and security measures.
        However, no system is 100% secure — use strong passwords and stay safe!
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Cookies & Tracking</h2>
      <p className="mb-4">
        We may use cookies or similar tech to improve your experience. You can disable cookies in your browser settings.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">6. Your Rights & Choices</h2>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>Access or update your data.</li>
        <li>Request deletion of your data.</li>
        <li>Withdraw consent (e.g., unsubscribe from emails).</li>
      </ul>
      <p className="mb-4">Contact us anytime: <strong>mizahitsolutions@gmail.com</strong></p>

      <h2 className="text-xl font-semibold mt-6 mb-2">7. Children’s Privacy</h2>
      <p className="mb-4">
        SkillSwap is not intended for users under 13. If you believe a child is using our platform, contact us immediately.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">8. Policy Changes</h2>
      <p className="mb-4">
        We may update this Privacy Policy occasionally. Major changes will be announced via email or notifications.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">9. Contact Us</h2>
      <p className="mb-4">
        For questions or concerns about this Privacy Policy:
        <br />
        📧 <strong>mizahitsolutions@gmail.com</strong>
      </p>
    </div>
  );
}
