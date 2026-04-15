import React, { useState } from 'react';

function Services() {
  const services = [
    { id: 1, name: 'Spa & Grooming', description: 'Professional bathing, hair styling, nail clipping, and ear cleaning for dogs and cats.', image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0c7?w=500', icon: 'fa-cut', price: 2500 },
    { id: 2, name: 'Luxury Boarding', description: '24/7 care, large play areas, customized feeding, and daily webcam updates for your peace of mind.', image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500', icon: 'fa-home', price: 1500 },
    { id: 3, name: 'Training Academy', description: 'Positive reinforcement programs covering basic obedience to advanced agility skills.', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500', icon: 'fa-medal', price: 8000 },
    { id: 4, name: 'Veterinary Care', description: 'Routine checkups, vaccinations, microchipping and expert health consultations.', image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=500', icon: 'fa-stethoscope', price: 1200 },
    { id: 5, name: 'Dog Walking', description: 'Active, supervised daily walks across safe neighborhood trails to keep your dog fit.', image: 'https://images.unsplash.com/photo-1522276498395-f4f68f7f8454?w=500', icon: 'fa-walking', price: 400 },
    { id: 6, name: 'Pet Sitting', description: 'Reliable in-home drop-in visits to feed, play, and care for pets in their familiar environment.', image: 'https://images.unsplash.com/photo-1501820488136-72669149e0d4?w=500', icon: 'fa-cat', price: 600 }
  ];

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [bookingStatus, setBookingStatus] = useState('idle');
  const [bookingRef, setBookingRef] = useState('');

  const openBookingModal = (service) => {
    setSelectedService(service);
    setBookingStatus('idle');
    setModalOpen(true);
  };

  const submitBooking = (e) => {
    e.preventDefault();
    setBookingStatus('processing');
    setTimeout(() => {
      setBookingRef('SRV-' + Math.random().toString(36).substr(2, 8).toUpperCase());
      setBookingStatus('confirmed');
    }, 1500);
  };

  return (
    <div className="container" style={{ margin: '4rem auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ color: 'var(--primary)', fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>Our Premium Services</h1>
        <p style={{ color: '#64748b', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
          Delivering specialized care, comfort, and training tailored to every single pet. 
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2.5rem' }}>
        {services.map(s => (
          <div key={s.id} style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', position: 'relative', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s ease' }}
               onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'}
               onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
            
            {/* Service Image Banner */}
            <div style={{ height: '220px', position: 'relative' }}>
              <img src={s.image} alt={s.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '50%', background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)' }}></div>
            </div>

            {/* Overlapping Icon Structure */}
            <div style={{ position: 'relative', padding: '2.5rem 2rem 2rem', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ 
                  position: 'absolute', top: '-35px', left: '50%', transform: 'translateX(-50%)', 
                  width: '70px', height: '70px', background: 'var(--primary)', color: 'white', 
                  borderRadius: '50%', border: '5px solid white', display: 'flex', 
                  justifyContent: 'center', alignItems: 'center', fontSize: '1.8rem',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                }}>
                <i className={`fas ${s.icon}`}></i>
              </div>
              
              <h3 style={{ fontSize: '1.6rem', color: 'var(--primary)', marginBottom: '1rem', fontWeight: 700 }}>{s.name}</h3>
              <p style={{ color: '#475569', marginBottom: '1.5rem', flex: 1, lineHeight: 1.6 }}>{s.description}</p>
              
              <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '1.5rem' }}>
                Starts at ₹{s.price}
              </div>

              <button 
                onClick={() => openBookingModal(s)}
                style={{ width: '100%', background: 'var(--primary)', color: 'white', border: 'none', padding: '1rem', borderRadius: '8px', fontSize: '1.05rem', fontWeight: 600, cursor: 'pointer', transition: 'background 0.3s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--secondary)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--primary)'}>
                Book Appointment <i className="fas fa-arrow-right" style={{ marginLeft: '8px' }}></i>
              </button>
            </div>
            
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {modalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px', width: '90%', maxWidth: '500px', position: 'relative' }}>
            <span style={{ position: 'absolute', top: '15px', right: '20px', fontSize: '1.8rem', cursor: 'pointer', color: '#94a3b8' }} onClick={() => setModalOpen(false)}>&times;</span>
            
            {bookingStatus === 'idle' && (
              <>
                <h2 style={{ color: 'var(--primary)', textAlign: 'center', marginBottom: '1.5rem' }}>Book an Appointment</h2>
                <div style={{ textAlign: 'center', marginBottom: '1.5rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <h4 style={{ color: 'var(--primary)', margin: 0 }}>{selectedService?.name}</h4>
                  <p style={{ color: 'var(--secondary)', fontWeight: 600, margin: '5px 0 0' }}>₹{selectedService?.price}</p>
                </div>
                
                <form onSubmit={submitBooking}>
                  <div style={{ marginBottom: '1.2rem' }}>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: '#475569' }}>Preferred Date</label>
                    <input type="date" required style={{ width: '100%', padding: '0.8rem', border: '1px solid #cbd5e1', borderRadius: '6px' }} />
                  </div>
                  <div style={{ marginBottom: '1.2rem' }}>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: '#475569' }}>Pet Name</label>
                    <input type="text" required placeholder="e.g. Max" style={{ width: '100%', padding: '0.8rem', border: '1px solid #cbd5e1', borderRadius: '6px' }} />
                  </div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: '#475569' }}>Contact Number</label>
                    <input type="tel" required placeholder="+91" style={{ width: '100%', padding: '0.8rem', border: '1px solid #cbd5e1', borderRadius: '6px' }} />
                  </div>
                  <button type="submit" style={{ width: '100%', background: 'var(--secondary)', color: 'white', border: 'none', borderRadius: '8px', padding: '1rem', fontSize: '1.1rem', fontWeight: 600, cursor: 'pointer' }}>
                    Confirm Request
                  </button>
                </form>
              </>
            )}

            {bookingStatus === 'processing' && (
              <div style={{ textAlign: 'center', padding: '3rem' }}>
                <i className="fas fa-circle-notch fa-spin fa-3x" style={{ color: 'var(--secondary)', marginBottom: '1.5rem' }}></i>
                <h3 style={{ color: 'var(--primary)' }}>Finalizing arrangement...</h3>
              </div>
            )}

            {bookingStatus === 'confirmed' && (
              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <i className="fas fa-check-circle fa-4x" style={{ color: 'var(--success)', marginBottom: '1rem' }}></i>
                <h2 style={{ color: 'var(--success)', marginBottom: '1rem' }}>It's Official!</h2>
                <p style={{ color: '#475569', marginBottom: '1rem' }}>Your appointment for <strong>{selectedService.name}</strong> is scheduled.</p>
                <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', display: 'inline-block', marginBottom: '1.5rem' }}>
                  Booking Ref: <strong style={{ color: 'var(--primary)' }}>{bookingRef}</strong>
                </div>
                <button onClick={() => setModalOpen(false)} style={{ display: 'block', width: '100%', background: 'white', border: '2px solid var(--primary)', color: 'var(--primary)', borderRadius: '8px', padding: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>
                  Return to Services
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default Services;
