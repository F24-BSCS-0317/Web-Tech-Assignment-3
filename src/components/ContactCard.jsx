import { MapPin, PhoneCall } from "lucide-react";

export default function ContactCard({ name, city, phone, photo, onView }) {
  return (
    <article className="card">
      {photo ? <img src={photo} alt={name} /> : <div className="initial">{name[0]}</div>}
      <h2>{name}</h2>
      <p><MapPin size={14} color="#f0646c" /> {city}</p>
      <p><PhoneCall size={14} color="#22b45e" /> {phone}</p>
      {onView && <button className="profile" onClick={onView}>View Profile</button>}
    </article>
  );
}
