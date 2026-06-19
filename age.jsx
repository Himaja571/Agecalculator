import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

// 1. THIS RUNS THE MOUNTING AT THE VERY START TO AVOID SYNTAX CONFLICTS
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<AgeCalculator />);
}

// 2. YOUR MAIN COMPONENT CODE
export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState('');
  const [age, setAge] = useState(null);
  const [details, setDetails] = useState(null);

  const calculateAge = () => {
    if (!birthDate) {
      alert('Please select a birth date');
      return;
    }

    const birth = new Date(birthDate);
    const today = new Date();

    if (birth > today) {
      alert('Birth date cannot be in the future');
      return;
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (months < 0 || (months === 0 && days < 0)) {
      years--;
      months += 12;
    }

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }

    const totalDays = Math.floor((today - birth) / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(totalDays / 7);

    setAge(years);
    setDetails({
      years,
      months,
      days,
      totalDays,
      weeks
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calculateAge();
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', padding: '40px 20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>Age Calculator</h1>
      
      <div style={{ 
        background: '#f8f9fa', 
        padding: '30px', 
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '8px', 
            fontWeight: '600',
            color: '#333'
          }}>
            Select Your Birth Date
          </label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            onKeyPress={handleKeyPress}
            max={today}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              border: '2px solid #ddd',
              borderRadius: '6px',
              boxSizing: 'border-box',
              transition: 'border-color 0.3s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#4CAF50'}
            onBlur={(e) => e.target.style.borderColor = '#ddd'}
          />
        </div>

        <button
          onClick={calculateAge}
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '16px',
            fontWeight: '600',
            background: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            transition: 'background 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.background = '#45a049'}
          onMouseLeave={(e) => e.target.style.background = '#4CAF50'}
        >
          Calculate Age
        </button>
      </div>

      {age !== null && (
        <div style={{
          marginTop: '30px',
          background: '#e8f5e9',
          padding: '25px',
          borderRadius: '10px',
          border: '2px solid #4CAF50'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{
              fontSize: '48px',
              fontWeight: 'bold',
              color: '#2e7d32',
              marginBottom: '10px'
            }}>
              {age}
            </div>
            <div style={{ fontSize: '18px', color: '#555', fontWeight: '500' }}>
              years old
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '15px',
            marginTop: '20px',
            paddingTop: '20px',
            borderTop: '2px solid #c8e6c9'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '12px', color: '#666', textTransform: 'uppercase', marginBottom: '5px' }}>
                Exact Age
              </div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#2e7d32' }}>
                {details.years}y {details.months}m {details.days}d
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '12px', color: '#666', textTransform: 'uppercase', marginBottom: '5px' }}>
                Total Days
              </div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#2e7d32' }}>
                {details.totalDays.toLocaleString()}
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '12px', color: '#666', textTransform: 'uppercase', marginBottom: '5px' }}>
                Total Weeks
              </div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#2e7d32' }}>
                {details.weeks.toLocaleString()}
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '12px', color: '#666', textTransform: 'uppercase', marginBottom: '5px' }}>
                Born On
              </div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#2e7d32' }}>
                {new Date(birthDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}