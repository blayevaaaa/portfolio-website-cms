import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { validateContactForm, isFormValid } from '../utils/validators';

const initialForm = { name: '', email: '', phone: '', message: '' };
const initialErrors = { name: '', email: '', phone: '', message: '' };

export default function Contact() {
  usePageTitle('Contact');
  const { addMessage, contact } = useAppContext();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState(initialErrors);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validateContactForm({ ...form, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validateContactForm(form);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateContactForm(form);
    setErrors(newErrors);
    setTouched({ name: true, email: true, phone: true, message: true });

    if (!isFormValid(newErrors)) return;

    addMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    });

    setSubmitted(true);
    setForm(initialForm);
    setTouched({});
    setErrors(initialErrors);
  };

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <h1>{contact.heading}</h1>
          <p>{contact.subtitle}</p>
        </header>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            {submitted && (
              <div className="alert-success-custom" role="alert">
                Thank you! Your message has been sent successfully.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={touched.name && errors.name ? 'is-invalid' : ''}
                  placeholder="Your full name"
                />
                {touched.name && errors.name && (
                  <span className="form-error">{errors.name}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={touched.email && errors.email ? 'is-invalid' : ''}
                  placeholder="you@example.com"
                />
                {touched.email && errors.email && (
                  <span className="form-error">{errors.email}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={touched.phone && errors.phone ? 'is-invalid' : ''}
                  placeholder="+994501234567 or 0501234567"
                />
                {touched.phone && errors.phone && (
                  <span className="form-error">{errors.phone}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={touched.message && errors.message ? 'is-invalid' : ''}
                  placeholder="Tell me about your project..."
                />
                {touched.message && errors.message && (
                  <span className="form-error">{errors.message}</span>
                )}
              </div>

              <button type="submit" className="btn btn-primary-custom">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
