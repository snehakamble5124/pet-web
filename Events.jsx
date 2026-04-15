import React, { useState, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function Events() {
  const allEvents = [
    { id: 1, title: 'National Dog Show 2026', description: 'The grandest stage for pedigree dogs to showcase agility and elegance.', date: new Date('2026-06-15').toISOString(), price: 500, image: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400' },
    { id: 2, title: 'Mega Pet Adoption Drive', description: 'Over 200 adorable rescued dogs and cats looking for their forever homes.', date: new Date('2026-06-18').toISOString(), price: 0, image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400' },
    { id: 3, title: 'Feline Welfare Symposium', description: 'Expert led panels on cat health, behavioral training, and advanced nutrition.', date: new Date('2026-07-02').toISOString(), price: 1200, image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400' },
    { id: 4, title: 'Paws & Paint Workshop', description: 'A fun afternoon painting portraits of your pets with guidance from local artists.', date: new Date('2026-07-20').toISOString(), price: 850, image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400' }
  ];

  const [filteredEvents, setFilteredEvents] = useState(allEvents);
  const [searchQuery, setSearchQuery] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingStatus, setBookingStatus] = useState('idle'); 
  const [bookingUser, setBookingUser] = useState(null);
  const [bookingRef, setBookingRef] = useState('');

  const ticketRef = useRef(null);

  const handleSearch = () => {
    const result = allEvents.filter(e => e.title.toLowerCase().includes(searchQuery.toLowerCase()) || e.description.toLowerCase().includes(searchQuery.toLowerCase()));
    setFilteredEvents(result);
  };

  const openBookingForm = (event) => {
    setSelectedEvent(event);
    setBookingStatus('idle');
    setModalOpen(true);
  };

  const submitBooking = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userInfo = {
      name: formData.get('name'), email: formData.get('email'),
      phone: formData.get('phone'), petType: formData.get('pet-type'), petName: formData.get('pet-name')
    };

    setBookingStatus('processing');
    setTimeout(() => {
      setBookingUser(userInfo);
      setBookingRef('BK-' + Math.random().toString(36).substr(2, 8).toUpperCase());
      setBookingStatus('confirmed');
    }, 1500);
  };

  const downloadTicket = () => {
    if (!ticketRef.current) return;
    html2canvas(ticketRef.current).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a5');
      const imgWidth = pdf.internal.pageSize.getWidth();
      const imgHeight = canvas.height * imgWidth / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`pawbbles-ticket-${bookingRef}.pdf`);
    });
  };

  return (
    <div className="container" style={{ margin: '3rem auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ color: 'var(--primary)', fontSize: '2.5rem', marginBottom: '1rem' }}>Pet Events & Competitions</h2>
        <p style={{ color: '#475569', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
          Discover upcoming local pet shows, adoption drives, and training workshops!
        </p>
      </div>

      {/* Filter Section */}
      <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', marginBottom: '3rem' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ flex: 1, position: 'relative' }}>
             <i className="fas fa-search" style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></i>
            <input 
              type="text" 
              placeholder="Search by event title or keywords..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem' }}
            />
          </div>
          <button className="btn" onClick={handleSearch} style={{ borderRadius: '8px', padding: '1rem 2rem' }}>Seek Events</button>
        </div>
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
          <h3 style={{ color: '#475569' }}>No Events Found</h3>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2.5rem' }}>
          {filteredEvents.map(e => (
            <div key={e.id} style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '220px', overflow: 'hidden' }}>
                <img src={e.image} alt={e.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ display: 'inline-block', background: 'var(--secondary)', color: 'white', padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.85rem', marginBottom: '1rem', width: 'fit-content', fontWeight: 600 }}>
                  {new Date(e.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--primary)' }}>{e.title}</h3>
                <div style={{ fontWeight: 'bold', color: 'var(--accent)', fontSize: '1.2rem', marginBottom: '1rem' }}>
                  {e.price === 0 ? 'Free Entry' : `Ticket: ₹${e.price}`}
                </div>
                <p style={{ color: '#475569', marginBottom: '2rem', flex: 1 }}>{e.description}</p>
                <button className="btn" style={{ width: '100%', borderRadius: '8px' }} onClick={() => openBookingForm(e)}>
                  {e.price === 0 ? 'Register Now' : 'Book Ticket'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Booking Modal */}
      {modalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px', width: '90%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>
            <span style={{ position: 'absolute', top: '15px', right: '20px', fontSize: '1.8rem', cursor: 'pointer', color: '#94a3b8' }} onClick={() => setModalOpen(false)}>&times;</span>
            
            {bookingStatus === 'idle' && (
              <>
                <h2 style={{ color: 'var(--primary)', textAlign: 'center', marginBottom: '1.5rem' }}>Reserve Your Spot</h2>
                <p style={{ textAlign: 'center', marginBottom: '1.5rem', fontWeight: 'bold', color: 'var(--secondary)' }}>{selectedEvent.title}</p>
                <form onSubmit={submitBooking}>
                  <div style={{ marginBottom: '1.2rem' }}>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: '#475569' }}>Full Name</label>
                    <input type="text" name="name" required placeholder="Enter your name" style={{ padding: '0.8rem', border: '1px solid #cbd5e1' }} />
                  </div>
                  <div style={{ marginBottom: '1.2rem' }}>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: '#475569' }}>Email</label>
                    <input type="email" name="email" required placeholder="Enter your email" style={{ padding: '0.8rem', border: '1px solid #cbd5e1' }} />
                  </div>
                  <div style={{ marginBottom: '1.2rem' }}>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: '#475569' }}>Pet Name</label>
                    <input type="text" name="pet-name" required placeholder="Enter your pet's name" style={{ padding: '0.8rem', border: '1px solid #cbd5e1' }} />
                  </div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: '#475569' }}>Pet Type</label>
                    <select name="pet-type" required style={{ padding: '0.8rem', border: '1px solid #cbd5e1' }}>
                      <option value="">Select Pet Type</option>
                      <option value="dog">Dog</option>
                      <option value="cat">Cat</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <button type="submit" className="btn" style={{ width: '100%', borderRadius: '8px', padding: '1rem' }}>Confirm & Generate Ticket</button>
                </form>
              </>
            )}

            {bookingStatus === 'processing' && (
              <div style={{ textAlign: 'center', padding: '3rem' }}>
                <i className="fas fa-circle-notch fa-spin fa-3x" style={{ color: 'var(--secondary)', marginBottom: '1.5rem' }}></i>
                <h3 style={{ color: 'var(--primary)' }}>Securing your reservation...</h3>
              </div>
            )}

            {bookingStatus === 'confirmed' && (
              <>
                <h2 style={{ color: 'var(--success)', textAlign: 'center', marginBottom: '1rem' }}><i className="fas fa-check-circle"></i> Confirmed!</h2>
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '1.5rem', borderRadius: '12px', textAlign: 'center', margin: '1.5rem 0' }}>
                  <p style={{ color: '#475569', marginBottom: '0.5rem' }}>Your ticket to <strong>{selectedEvent.title}</strong> is ready.</p>
                  <p style={{ color: '#475569' }}>Reference ID: <strong style={{ color: 'var(--primary)' }}>{bookingRef}</strong></p>
                </div>
                
                {/* Hidden Ticket specifically for PDF generation */}
                <div style={{ overflow: 'hidden', height: 0 }}>
                  <div ref={ticketRef} style={{ width: '600px', padding: '40px', background: '#ffffff', border: '4px solid #0f172a', borderRadius: '12px', fontFamily: 'sans-serif' }}>
                    <div style={{ borderBottom: '2px dashed #cbd5e1', paddingBottom: '20px', marginBottom: '20px', textAlign: 'center' }}>
                      <h3 style={{ color: '#0ea5e9', fontSize: '2.4rem', margin: 0, textTransform: 'uppercase', letterSpacing: '2px' }}>Event Ticket</h3>
                      <p style={{ color: '#64748b', margin: '10px 0 0 0', fontSize: '1.2rem' }}>Pawbbles Premium Events</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem', fontSize: '1.2rem' }}>
                      <div style={{ fontWeight: 'bold', color: '#64748b' }}>Booking Ref:</div><div style={{ fontWeight: 'bold', color: '#0f172a' }}>{bookingRef}</div>
                      <div style={{ fontWeight: 'bold', color: '#64748b' }}>Event:</div><div style={{ color: '#0f172a' }}>{selectedEvent.title}</div>
                      <div style={{ fontWeight: 'bold', color: '#64748b' }}>Date:</div><div style={{ color: '#0f172a' }}>{new Date(selectedEvent.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                      <div style={{ fontWeight: 'bold', color: '#64748b' }}>Guest Name:</div><div style={{ color: '#0f172a' }}>{bookingUser.name}</div>
                      <div style={{ fontWeight: 'bold', color: '#64748b' }}>Pet Details:</div><div style={{ color: '#0f172a' }}>{bookingUser.petName} ({bookingUser.petType})</div>
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '40px', fontSize: '80px', color: '#0f172a' }}>
                      <i className="fas fa-qrcode"></i>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                  <button className="btn" style={{ flex: 1, borderRadius: '8px' }} onClick={downloadTicket}>
                    <i className="fas fa-file-pdf" style={{ marginRight: '8px' }}></i> Download PDF
                  </button>
                  <button onClick={() => setModalOpen(false)} style={{ flex: 1, background: 'white', border: '2px solid #cbd5e1', color: '#475569', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>Close</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Events;
