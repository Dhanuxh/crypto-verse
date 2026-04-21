export default function Contact() {
  return (
    <div className="page-container fade-in">
      <h1 className="page-title">Contact Us</h1>
      <p className="page-description">Have a question or feedback? We'd love to hear from you.</p>
      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button type="submit" className="submit-btn">Send Message</button>
      </form>
    </div>
  );
}
