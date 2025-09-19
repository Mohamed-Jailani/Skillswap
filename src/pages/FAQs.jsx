export default function FAQs() {
  const faqs = [
    {
      question: "What is SkillSwap?",
      answer: "SkillSwap is a free platform where people exchange skills with each other without any money involved."
    },
    {
      question: "How do I request a skill swap?",
      answer: "Once you create your profile, browse skills, and click 'Swap Now' on someone you'd like to learn from. You’ll be prompted to send a request."
    },
    {
      question: "Is it really free?",
      answer: "Yes! No money changes hands — it’s all about sharing and learning."
    },
    {
      question: "Can I both teach and learn?",
      answer: "Absolutely. Most users both offer a skill and seek to learn something new."
    },
    {
      question: "Do I need to be an expert?",
      answer: "Not at all! Just be honest about what you know and share your passion. Everyone starts somewhere!"
    }
  ];

  return (
    <div className="pt-16 pb-8 px-4 max-w-3xl mx-auto text-gray-800">
      <h1 className="text-4xl font-bold mb-6 text-center">Frequently Asked Questions</h1>
      {faqs.map((faq, index) => (
        <div key={index} className="mb-6">
          <h2 className="text-xl font-semibold mb-1">{faq.question}</h2>
          <p className="text-gray-700">{faq.answer}</p>
        </div>
      ))}
    </div>
  );
}
