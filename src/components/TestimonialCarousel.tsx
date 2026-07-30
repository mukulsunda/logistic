import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './TestimonialCarousel.css';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "Vessel Vista transformed our supply chain. Their on-time delivery rate is unmatched, and the real-time tracking gives us complete peace of mind.",
    name: "Sarah Jenkins",
    role: "Supply Chain Director",
    company: "TechFlow Electronics",
  },
  {
    quote: "We switched from three separate carriers to Vessel Vista. The consolidation saved us 30% on shipping costs while improving delivery times significantly.",
    name: "Michael Chen",
    role: "Operations Manager",
    company: "Global Retail Solutions",
  },
  {
    quote: "Their team treats our freight like their own. The level of care and communication we get from our dedicated account manager is something we've never experienced before.",
    name: "Emily Thornton",
    role: "Supply Chain Manager",
    company: "Greenfield Manufacturing",
  },
];

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const next = () => goTo((current + 1) % testimonials.length);
  const prev = () => goTo((current - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const interval = setInterval(next, 8000);
    return () => clearInterval(interval);
  }, [current, next]);

  return (
    <div className="testimonial-carousel" id="testimonials">
      <div className="testimonial-carousel__content">
        <blockquote className="testimonial-carousel__quote" key={current}>
          "{testimonials[current].quote}"
        </blockquote>
        <div className="testimonial-carousel__author" key={`author-${current}`}>
          <div className="testimonial-carousel__name">{testimonials[current].name}</div>
          <div className="testimonial-carousel__role">
            {testimonials[current].role} — {testimonials[current].company}
          </div>
        </div>
      </div>

      <div className="testimonial-carousel__controls">
        <button
          className="testimonial-carousel__btn"
          onClick={prev}
          aria-label="Previous testimonial"
          id="testimonial-prev"
        >
          <ChevronLeft size={28} strokeWidth={1.5} />
        </button>
        <div className="testimonial-carousel__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonial-carousel__dot ${i === current ? 'testimonial-carousel__dot--active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button
          className="testimonial-carousel__btn"
          onClick={next}
          aria-label="Next testimonial"
          id="testimonial-next"
        >
          <ChevronRight size={28} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
