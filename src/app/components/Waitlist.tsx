import { useState } from "react";
import { ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import { AnimateIn } from "./AnimateIn";
import { motion } from "motion/react";
import { db } from "../../firebase";
import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [type, setType] = useState<"customer" | "salon">("customer");
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
const [phone, setPhone] = useState("");
const [salonName, setSalonName] = useState("");
const [city, setCity] = useState("");

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!email) return;

  try {
    // Save to Firestore
    await addDoc(collection(db, "waitlist"), {
  name,
  salonName,
  phone,
  city,
  email,
  type,
  createdAt: serverTimestamp(),
});

    // Try to send email via Cloud Function (non-blocking)
    try {
      const cloudFunctionUrl = "https://us-central1-digisaloon-86247.cloudfunctions.net/sendWaitlistEmail";
      
      const response = await fetch(cloudFunctionUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          type,
        }),
      });

      if (!response.ok) {
        console.warn("Email sending failed, but data was saved");
      }
    } catch (emailError) {
      // Email sending failed, but Firestore data was already saved
      console.warn("Email notification failed (CORS or network issue), but data was saved:", emailError);
    }

    setSubmitted(true);
    setEmail("");
  } catch (error) {
    console.error("Error saving email:", error);
    alert("Something went wrong");
  }
};

  return (
    <section
      id="waitlist"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #7F1D1D 0%, #991B1B 50%, #B91C1C 100%)" }}
    >
      {/* Animated background blobs */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, #E8B4B8 0%, transparent 70%)", translateX: "30%", translateY: "-30%" }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.18, 0.28, 0.18] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, #fff 0%, transparent 70%)", translateX: "-40%", translateY: "40%" }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.08, 0.14, 0.08] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <AnimateIn direction="up">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
            style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}
          >
            <Sparkles className="w-3.5 h-3.5 text-white opacity-80" />
            <span className="text-sm text-white opacity-90" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600 }}>
              Limited Early Access
            </span>
          </div>

          <p>
            <div
  className="inline-block px-4 py-2 rounded-full mb-6"
  style={{
    background: "rgba(255,255,255,0.12)",
    color: "#fff",
  }}
>
  ⏳ Only First 500 Users Get Premium Benefits
</div>
            </p>

          <h2
            className="mb-4"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#fff",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            Ready to Skip the Waiting Line?
          </h2>

          <p
            className="mb-10 max-w-xl mx-auto"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "rgba(255,255,255,0.78)", fontSize: "1.1rem", lineHeight: 1.7 }}
          >
            Join 150+ early users and 50+ salon partners already on the waitlist. Be the first to experience DigiSaloon when we launch in Ranchi.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={0.15}>
          {!submitted ? (
            <div
              className="rounded-2xl p-6 lg:p-8"
              style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              {/* Toggle */}
              <div className="inline-flex rounded-full p-1 mb-6" style={{ background: "rgba(0,0,0,0.2)" }}>
                {(["customer", "salon"] as const).map((t) => (
                  <motion.button
                    key={t}
                    onClick={() => setType(t)}
                    layout
                    className="px-5 py-2 rounded-full text-sm relative"
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 600,
                      background: type === t ? "#fff" : "transparent",
                      color: type === t ? "#991B1B" : "rgba(255,255,255,0.75)",
                      transition: "background 0.2s, color 0.2s",
                    }}
                  >
                    {t === "customer" ? "I'm a Customer" : "I Own a Salon"}
                  </motion.button>
                ))}
              </div>

              

               {type === "customer" && (
  <div className="flex flex-col gap-3 mb-3">
    <input
      type="text"
      placeholder="Your Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
                        className="flex-1 px-5 py-3.5 rounded-full outline-none text-sm"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "rgba(255,255,255,0.95)", color: "#111827", border: "none" }}
    />
    <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email to join waitlist"
                  required
                  className="flex-1 px-5 py-3.5 rounded-full outline-none text-sm"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "rgba(255,255,255,0.95)", color: "#111827", border: "none" }}
                />

    <form onSubmit={handleSubmit} className="flex flex-col gap-3 justify-center">
      <motion.button
        type="submit"
        whileHover={{ y: -1, boxShadow: "0 8px 24px rgba(0,0,0,0.25)" }}
        whileTap={{ scale: 0.97 }}
        className="mx-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm whitespace-nowrap"
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700,
          background: "#fff",
          color: "#991B1B",
          boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
        }}
      >
        Join Waitlist
        <ArrowRight className="w-4 h-4" />
      </motion.button>
    </form>
  </div>
)}

               {type === "salon" && (
  <div className="flex flex-col gap-3 mb-3">
    <input
      type="text"
      placeholder="Owner Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
                        className="flex-1 px-5 py-3.5 rounded-full outline-none text-sm"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "rgba(255,255,255,0.95)", color: "#111827", border: "none" }}
    />

    <input
      type="text"
      placeholder="Salon Name"
      value={salonName}
      onChange={(e) => setSalonName(e.target.value)}
                        className="flex-1 px-5 py-3.5 rounded-full outline-none text-sm"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "rgba(255,255,255,0.95)", color: "#111827", border: "none" }}
    />

    <input
      type="tel"
      placeholder="Mobile Number"
      value={phone}
      onChange={(e) => setPhone(e.target.value)}
                        className="flex-1 px-5 py-3.5 rounded-full outline-none text-sm"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "rgba(255,255,255,0.95)", color: "#111827", border: "none" }}
    />

    <input
      type="text"
      placeholder="City"
      value={city}
      onChange={(e) => setCity(e.target.value)}
                       className="flex-1 px-5 py-3.5 rounded-full outline-none text-sm"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "rgba(255,255,255,0.95)", color: "#111827", border: "none" }}
    />

    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Enter your business email"
      required
      className="flex-1 px-5 py-3.5 rounded-full outline-none text-sm"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "rgba(255,255,255,0.95)", color: "#111827", border: "none" }}
    />

    <form onSubmit={handleSubmit} className="flex flex-col gap-3 justify-center">
      <motion.button
        type="submit"
        whileHover={{ y: -1, boxShadow: "0 8px 24px rgba(0,0,0,0.25)" }}
        whileTap={{ scale: 0.97 }}
        className="mx-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm whitespace-nowrap"
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700,
          background: "#fff",
          color: "#991B1B",
          boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
        }}
      >
        Partner With Us
        <ArrowRight className="w-4 h-4" />
      </motion.button>
    </form>
  </div>
)}

              <p className="mt-4 text-xs" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "rgba(255,255,255,0.55)" }}>
                No spam, ever. Unsubscribe anytime. Your data is safe with us.
              </p>
            </div>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl p-8 text-center"
              style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.2)" }}
              >
                <CheckCircle className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1.4rem", color: "#fff" }}>
                🎉 Welcome to DigiSaloon Early Access!

                You're among the first users who will get:
                ✅ Priority Launch Access
                ✅ Exclusive Discounts
                ✅ Early App Updates
              </h3>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "rgba(255,255,255,0.75)", fontSize: "0.95rem" }}>
                We'll email you at <strong className="text-white">{email}</strong> when we launch. Stay tuned!
              </p>
            </motion.div>
          )}
        </AnimateIn>
      </div>
    </section>
  );
}
