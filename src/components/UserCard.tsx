import React from 'react';
import { User } from '../types/user';

interface UserCardProps {
  user: User;
}

export const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const { name, email, phone, location, picture, dob } = user;
  const fullName = `${name.title} ${name.first} ${name.last}`;
  const locationString = `${location.city}, ${location.state}, ${location.country}`;
  
  // Format Date of Birth
  const formattedDob = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(dob.date));

  return (
    <div className="card">
      <span className="age-badge">{dob.age} yrs</span>
      
      <div className="card-image-container">
        <img 
          src={picture.large} 
          alt={fullName} 
          className="card-image"
          loading="lazy"
        />
      </div>
      
      <h3 className="card-name">{fullName}</h3>
      <a href={`mailto:${email}`} className="card-email">{email}</a>
      
      <div className="card-details">
        <div className="card-detail-item">
          <span className="detail-icon">📞</span>
          <span>{phone}</span>
        </div>
        <div className="card-detail-item">
          <span className="detail-icon">📍</span>
          <span>{locationString}</span>
        </div>
        <div className="card-detail-item">
          <span className="detail-icon">🎂</span>
          <span>{formattedDob}</span>
        </div>
      </div>
    </div>
  );
};
