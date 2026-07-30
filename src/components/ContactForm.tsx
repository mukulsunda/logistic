import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import './ContactForm.css';

interface ContactFormProps {
  variant?: 'dark' | 'light';
}

export default function ContactForm({ variant = 'light' }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={`contact-form__success ${variant === 'dark' ? 'contact-form--dark' : ''}`}>
        <CheckCircle size={64} strokeWidth={1.5} className="contact-form__success-icon" />
        <h3>Message Sent</h3>
        <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <form
      className={`contact-form ${variant === 'dark' ? 'contact-form--dark' : ''}`}
      onSubmit={handleSubmit}
      id="contact-form"
    >
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="contact-name">Full Name *</label>
          <input
            type="text"
            id="contact-name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            required
          />
        </div>
        <div className="contact-form__field">
          <label htmlFor="contact-email">Email *</label>
          <input
            type="email"
            id="contact-email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@company.com"
            required
          />
        </div>
      </div>

      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="contact-phone">Phone</label>
          <input
            type="tel"
            id="contact-phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="(555) 000-0000"
          />
        </div>
        <div className="contact-form__field">
          <label htmlFor="contact-company">Company</label>
          <input
            type="text"
            id="contact-company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Acme Corp"
          />
        </div>
      </div>

      <div className="contact-form__field">
        <label htmlFor="contact-service">Service Needed</label>
        <select
          id="contact-service"
          name="service"
          value={formData.service}
          onChange={handleChange}
        >
          <option value="">Select a service</option>
          <option value="ftl">Full Truckload (FTL)</option>
          <option value="ltl">Less Than Truckload (LTL)</option>
          <option value="palletized">Palletized Freight</option>
          <option value="warehousing">Warehousing & Distribution</option>
          <option value="crossborder">Cross-Border Logistics</option>
          <option value="lastmile">Last Mile Delivery</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="contact-form__field">
        <label htmlFor="contact-message">Message *</label>
        <textarea
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your shipping needs..."
          rows={5}
          required
        />
      </div>

      <button type="submit" className="btn btn-primary contact-form__submit" id="contact-submit">
        Send Message
        <Send size={18} strokeWidth={2.5} />
      </button>
    </form>
  );
}
