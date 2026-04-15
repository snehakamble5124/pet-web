import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ animation: 'fadeIn 0.6s ease-out forwards' }}>
      <div style={{ textAlign: 'center', margin: '4rem 0' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '2rem', color: 'var(--primary)', fontWeight: 700 }}>
          Welcome to Pawbbles
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '0 auto', marginBottom: '2rem' }}>
          Discover premium pet products, elite grooming services, and exciting events built specially for your furry best friends.
        </p>
        <Link to="/products">
          <button className="btn" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
            Shop Now <i className="fas fa-arrow-right" style={{ marginLeft: '10px' }}></i>
          </button>
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ background: 'white', padding: '2rem', borderRadius: '16px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', color: 'var(--secondary)', marginBottom: '1rem' }}><i className="fas fa-heart"></i></div>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>Premium Health</h3>
          <p style={{ color: '#666' }}>Track your pet's health records seamlessly via your private dashboard.</p>
        </div>
        <div style={{ background: 'white', padding: '2rem', borderRadius: '16px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}><i className="fas fa-award"></i></div>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>Elite Services</h3>
          <p style={{ color: '#666' }}>From walking to veterinary consults, book trusted professionals easily.</p>
        </div>
        <div style={{ background: 'white', padding: '2rem', borderRadius: '16px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', color: '#4a90e2', marginBottom: '1rem' }}><i className="fas fa-calendar-alt"></i></div>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>Fun Events</h3>
          <p style={{ color: '#666' }}>Join pet competitions and fun meetups in your area. Buy tickets today.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
