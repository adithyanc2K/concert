import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminEditConcerts from "../Skelitons/adminTicketSkelitons/amineditConcerts/AdminEditConcerts";
import { Link } from "react-router-dom";
function CreateConcerts() {
  const [message, setMessage] = useState("");
  const [concerts, setConcerts] = useState([]); // array, not string

  const [concertName, setConcertName] = useState("");
  const [venue, setVenue] = useState("");
  const [ticketPrice, setTicketPrice] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [availableTickets, setAvailableTickets] = useState("");
  const [thumbnail, setThumbnail] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const formData = new FormData();
      formData.append("concertName", concertName);
      formData.append("venue", venue);
      formData.append("ticketPrice", ticketPrice);
      formData.append("availableTickets", availableTickets);
      formData.append("date", date);
      formData.append("starttime", startTime);
      formData.append("endtime", endTime);
      if (thumbnail) formData.append("thumbnail", thumbnail);

      const res = await axios.post(
        "http://localhost:3000/v1/admin/createConcert",
        formData,
        { withCredentials: true }
      );
      console.log("Concert created:", res.data);

      setMessage("Concert created successfully!");
      fetchConcerts(); // ✅ refresh concerts after creation
    } catch (error) {
      if (error.response?.data?.message) {
        setMessage(error.response.data.message);
      } else {
        setMessage(error.message);
      }
    }
  };

  // Fetch all concerts
  const fetchConcerts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/v1/admin/getAllConcerts",
        { withCredentials: true }
      );
      setConcerts(res.data.concerts);
    } catch (err) {
      console.error(err);
    }
  };

  // fetch on mount only
  useEffect(() => {
    fetchConcerts();
  }, []);

  return (
    <div style={{ backgroundColor: "#000", height:"800px", padding: "20px 0" }}>
  <div className="container">
    <div className="row">
      {/* Form Section */}
      <div className="col-12 col-md-4 col-lg-3 mb-4">
        <h3 className="text-white">Create Concerts</h3>
        <form encType="multipart/form-data" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Concert Name"
            className="form-control my-2"
            value={concertName}
            onChange={(e) => setConcertName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Venue"
            className="form-control my-2"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
          />
          <input
            type="file"
            className="form-control my-2"
            onChange={(e) => setThumbnail(e.target.files[0])}
          />
          <input
            type="number"
            placeholder="Ticket Price"
            className="form-control my-2"
            value={ticketPrice}
            onChange={(e) => setTicketPrice(e.target.value)}
          />
          <input
            type="number"
            placeholder="Available Tickets"
            className="form-control my-2"
            value={availableTickets}
            onChange={(e) => setAvailableTickets(e.target.value)}
          />
          <input
            type="date"
            className="form-control my-2"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <input
            type="time"
            placeholder="Start Time"
            className="form-control my-2"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
          <input
            type="time"
            placeholder="End Time"
            className="form-control my-2"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
          <input
            type="submit"
            className="btn btn-primary w-100 my-2"
            value="Create Concert"
          />
        </form>
        {message && <p className="text-success">{message}</p>}
      </div>

      {/* Concert List Section */}
      <div className="col-12 col-md-8 col-lg-9 bg-dark py-3" style={{ minHeight: "600px", overflowY: "auto" }}>
        <div className="row">
          {concerts.length > 0 ? (
            concerts.map((c) => (
              <div key={c._id} className="col-12 col-sm-6 col-md-4 col-lg-4 mb-4">
                <Link className="text-decoration-none" to={`/admin/createconcerts/singleConcert/${c._id}`}>
                <div className="card bg-dark border-0 text-center">
                  <img
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                    src={c.thumbnail|| 'https://baumgartnerlaw.com/wp-content/uploads/bb-plugin/cache/placeholder-landscape-portrait-4eea2dd1d1d9ff8f187f36b7e122959a-60d3e1bfe9c4c.jpg'}
                    alt={c.concertName}
                  />
                  <div className="card-body p-2">
                    <h5 className="card-title text-white">{c.concertName}</h5>
                    
                  </div>
                </div>
                </Link>
              </div>
            ))
          ) : (
            <AdminEditConcerts />
          )}
        </div>
      </div>
    </div>
  </div>
</div>

  );
}

export default CreateConcerts;
