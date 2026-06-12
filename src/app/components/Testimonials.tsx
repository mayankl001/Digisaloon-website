import { Star, Quote } from "lucide-react";
import { StaggerChildren } from "./AnimateIn";
import { AnimateIn } from "./AnimateIn";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";


export function Testimonials() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [name, setName] = useState("");
const [reviewText, setReviewText] = useState("");
const [rating, setRating] = useState(5);
  useEffect(() => {
  const q = query(
    collection(db, "reviews"),
    orderBy("createdAt", "desc")
  );

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const reviewData = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setReviews(reviewData);
  });

  return () => unsubscribe();
}, []);

const submitReview = async () => {
  if (!name || !reviewText) {
    alert("Please fill all fields");
    return;
  }

  try {
    await addDoc(collection(db, "reviews"), {
      name,
      review: reviewText,
      rating,
      role: "Customer",
      location: "India",
      tag: "Verified User",
      avatar: "",
      createdAt: serverTimestamp(),
    });

    setName("");
    setReviewText("");
    setRating(5);
    setShowReviewForm(false);

    alert("Review submitted successfully 🎉");
  } catch (error) {
    console.error(error);
    alert("Failed to submit review");
  }
};
  return (
    <section className="py-20 lg:py-28" style={{ background: "#fff" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn direction="up" className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4"
            style={{ background: "rgba(153,27,27,0.07)", border: "1px solid rgba(153,27,27,0.12)" }}
          >
            <span className="text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, color: "#991B1B" }}>
              Testimonials
            </span>
          </div>
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              color: "#111827",
              letterSpacing: "-0.02em",
            }}
          >
            People <span style={{ color: "#991B1B" }}>love</span> DigiSaloon
          </h2>
          <p
            className="mt-4 max-w-lg mx-auto"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#6B7280", fontSize: "1.05rem", lineHeight: 1.7 }}
          >
            From early users to salon partners — here's what they're saying.
          </p>
          <motion.button
  onClick={() => setShowReviewForm(true)}
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
  className="mt-6 px-6 py-3 rounded-full text-white font-semibold"
  style={{
    background: "linear-gradient(135deg, #991B1B 0%, #B91C1C 100%)",
  }}
>
  Write a Review ⭐
</motion.button>
        </AnimateIn>

        {showReviewForm && (
  <div className="max-w-md mx-auto mb-10 bg-white p-6 rounded-2xl shadow-lg border">
    <h3 className="text-xl font-bold mb-4">
      Write a Review
    </h3>

   <input
  type="text"
  placeholder="Your Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  className="w-full p-3 border rounded-lg mb-3"
/>

   <textarea
  placeholder="Write your review..."
  rows={4}
  value={reviewText}
  onChange={(e) => setReviewText(e.target.value)}
  className="w-full p-3 border rounded-lg mb-3"
/>

<select
  value={rating}
  onChange={(e) => setRating(Number(e.target.value))}
  className="w-full p-3 border rounded-lg mb-3"
>
  <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
  <option value={4}>⭐⭐⭐⭐ (4)</option>
  <option value={3}>⭐⭐⭐ (3)</option>
  <option value={2}>⭐⭐ (2)</option>
  <option value={1}>⭐ (1)</option>
</select>

    <button
  onClick={submitReview}
  className="w-full py-3 rounded-lg text-white font-semibold"
  style={{
    background: "linear-gradient(135deg,#991B1B,#B91C1C)",
  }}
>
  Submit Review
</button>
  </div>
)}

        <StaggerChildren
          className="grid md:grid-cols-3 gap-6"
          stagger={0.13}
          direction="up"
          delay={0.05}
        >
          {reviews.slice(0, 3).map((r, i) => (
            
            <motion.div
              key={i}
              whileHover={i !== 1 ? { y: -6, boxShadow: "0 20px 56px rgba(0,0,0,0.08)" } : {}}
              className="rounded-2xl p-7 flex flex-col"
              style={{
                background: i === 1 ? "linear-gradient(160deg, #991B1B 0%, #7F1D1D 100%)" : "#FAFAFA",
                border: i === 1 ? "none" : "1px solid rgba(0,0,0,0.06)",
                boxShadow: i === 1 ? "0 24px 64px rgba(153,27,27,0.3)" : "none",
              }}
            >
              <div className="mb-4">
                <Quote className="w-6 h-6" style={{ color: i === 1 ? "rgba(255,255,255,0.4)" : "#E8B4B8" }} />
              </div>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-current" style={{ color: i === 1 ? "rgba(255,255,255,0.9)" : "#F59E0B" }} />
                ))}
              </div>
              <p
                className="flex-1 mb-6 leading-relaxed"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: i === 1 ? "rgba(255,255,255,0.88)" : "#374151", fontSize: "0.92rem", lineHeight: 1.7 }}
              >
                "{r.review}"
              </p>
              <div className="flex items-center gap-3">
               <img
  src={r.avatar || `https://i.pravatar.cc/150?u=${r.name}`}
  alt={r.name}
  className="w-11 h-11 rounded-full object-cover"
  style={{
    border: i === 1
      ? "2px solid rgba(255,255,255,0.4)"
      : "2px solid #E8B4B8"
  }}
  
/>
                <div>
                  <p className="text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: i === 1 ? "#fff" : "#111827" }}>
                    {r.name}
                  </p>
                  <p className="text-xs" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: i === 1 ? "rgba(255,255,255,0.65)" : "#6B7280" }}>
                    {r.role} · {r.location}
                  </p>
                </div>
                <div
                  className="ml-auto rounded-full px-2.5 py-1"
                  style={{ background: i === 1 ? "rgba(255,255,255,0.15)" : "rgba(153,27,27,0.07)" }}
                >
                  <span className="text-xs" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, color: i === 1 ? "rgba(255,255,255,0.85)" : "#991B1B" }}>
                    {r.tag}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
