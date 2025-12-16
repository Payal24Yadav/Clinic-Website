import "../styles/Book.css";
import { useState } from "react";
import { toast } from "react-toastify";

function Book() {
  // ✅ useState for form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ log form values
    console.log({ name, email, phone, date, timeSlot, notes });

    // ✅ show toast
    toast.success("Your appointment has been booked successfully!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });

    // ✅ reset form fields
    setName("");
    setEmail("");
    setPhone("");
    setDate("");
    setTimeSlot("");
    setNotes("");
  };

  return (
    <div className="booking-section">
      <div className="booking-container">
        <h1 className="booking-title">Book Your Appointment</h1>
        <p className="booking-subtitle">
          Fill the form below to schedule your visit with our trusted General
          Physician.
        </p>

        <form className="booking-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <select
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            required
          >
            <option value="">Select Time Slot</option>
            <option value="9am-11am">9 AM - 11 AM</option>
            <option value="11am-1pm">11 AM - 1 PM</option>
            <option value="2pm-4pm">2 PM - 4 PM</option>
            <option value="4pm-6pm">4 PM - 6 PM</option>
          </select>
          <textarea
            placeholder="Additional Notes"
            rows="4"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          ></textarea>
          <button type="submit" className="booking-btn">
            Book Appointment
          </button>
        </form>
      </div>
    </div>
  );
}

export default Book;
