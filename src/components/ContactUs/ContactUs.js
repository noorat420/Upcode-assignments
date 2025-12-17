import { useState } from "react";
import "../ContactUs/contact.css"


function ContactUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit() {
    alert("Form submitted!");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="contact-container">
      <h2>Contact Us</h2>
      
      <p>Name:</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>Email:</p>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <p>Message:</p>
      <textarea
        rows="4"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      ></textarea>

      <br /><br />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default ContactUs;


