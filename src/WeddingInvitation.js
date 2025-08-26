import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Calendar, Users, Phone, Mail, X, Star } from 'lucide-react';
import './WeddingInvitation.css';

const WeddingInvitation = () => {
  const [showModal, setShowModal] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openModal = (modalType) => {
    setShowModal(modalType);
  };

  const closeModal = () => {
    setShowModal(null);
  };

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #4a1d4a 0%, #6b2c6b 25%, #8b4a8b 50%, #6b2c6b 75%, #4a1d4a 100%)' }}>
      
      {/* Enhanced Golden Glittery Background */}
      <div className="absolute inset-0">
        {/* Large golden sparkles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={`large-${i}`}
            className="absolute animate-pulse text-yellow-400"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '12px',
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 2 + 2}s`,
              textShadow: '0 0 10px rgba(255, 215, 0, 0.8)',
            }}
          >
            ✨
          </div>
        ))}
        
        {/* Medium golden sparkles */}
        {[...Array(25)].map((_, i) => (
          <div
            key={`medium-${i}`}
            className="absolute animate-bounce text-yellow-300"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '8px',
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${Math.random() * 1.5 + 2.5}s`,
              textShadow: '0 0 8px rgba(255, 215, 0, 0.6)',
            }}
          >
            ⭐
          </div>
        ))}
        
        {/* Small golden glitter */}
        {[...Array(40)].map((_, i) => (
          <div
            key={`small-${i}`}
            className="absolute animate-pulse text-yellow-200 opacity-70"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '4px',
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 1 + 3}s`,
              textShadow: '0 0 6px rgba(255, 215, 0, 0.4)',
            }}
          >
            ✦
          </div>
        ))}
        
        {/* Floating golden particles */}
        {[...Array(30)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute rounded-full bg-gradient-to-r from-yellow-400 to-yellow-200 opacity-60 float-animation"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              animationDelay: `${Math.random() * 2}s`,
              boxShadow: '0 0 10px rgba(255, 215, 0, 0.8)',
            }}
          />
        ))}
        
        {/* Golden geometric pattern overlay */}
        <div className="absolute inset-0 opacity-15">
          <div className="w-full h-full bg-repeat" style={{ 
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,215,0,0.3) 2px, transparent 2px)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        {/* Golden shimmer overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-yellow-300/10"></div>
      </div>

      <div className="relative z-10 p-6 md:p-12">
        {/* Professional Header with Blessing */}
        <div className="text-center mb-16">
          <div className="inline-block relative">
            {/* Divine Blessing Header */}
            <div className="mb-8">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg border-2 border-yellow-300/50">
                <div className="text-2xl">🕉️</div>
              </div>
              <p className="text-lg text-yellow-300 tracking-wider font-light" style={{ fontFamily: 'Georgia, serif', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>
                Blessed by Sri Venkateswara
              </p>
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mt-4"></div>
            </div>
            
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg border-2 border-yellow-300/30">
              <div className="text-white text-2xl font-bold" style={{ fontFamily: 'Georgia, serif', textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
                <span className="relative">A</span>
                <span className="relative -ml-2">D</span>
              </div>
            </div>
            <h1 className="text-2xl md:text-3xl font-light text-white mb-2 tracking-wider" style={{ fontFamily: 'Georgia, serif', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
              The Honour of Your Presence is Requested
            </h1>
            <p className="text-sm text-yellow-200 tracking-widest uppercase">By Divine Grace</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Main Invitation */}
          <div className="text-center mb-16">
            <div 
              className="relative mb-12"
              style={{ transform: `translateY(${scrollY * 0.05}px)` }}
            >
              <h2 className="text-3xl md:text-5xl font-light text-white mb-6 tracking-wide" style={{ fontFamily: 'Georgia, serif', textShadow: '2px 2px 6px rgba(0,0,0,0.5)' }}>
                Wedding Celebration
              </h2>
              <div className="w-32 h-px bg-gradient-to-r from-transparent via-yellow-300 to-transparent mx-auto mb-8"></div>
            </div>
            
            <p className="text-lg md:text-xl text-yellow-100 font-light leading-relaxed max-w-2xl mx-auto" style={{ fontFamily: 'Georgia, serif', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>
              We cordially invite you to witness and celebrate the sacred union of our beloved children
            </p>
          </div>

          {/* Elegant Wedding Card with Golden Accents */}
          <div className="wedding-card backdrop-blur-2xl rounded-2xl p-12 md:p-16 border border-yellow-300/30 shadow-2xl mb-12">
            
            {/* Family Presentation */}
            <div className="grid md:grid-cols-2 gap-12 mb-16">
              {/* Bride's Family */}
              <div className="text-center">
                <div className="mb-8">
                  <Users className="w-12 h-12 text-yellow-300 mx-auto mb-4 icon-glow" />
                  <h3 className="text-xl font-medium text-white mb-4 tracking-wide" style={{ fontFamily: 'Georgia, serif', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>
                    Mr. & Mrs. Muthaiya
                  </h3>
                  <div className="w-16 h-px bg-yellow-300 mx-auto mb-6 line-glow"></div>
                  <p className="text-yellow-200 text-sm uppercase tracking-widest mb-2">Request the pleasure of your company</p>
                  <p className="text-yellow-200 text-sm uppercase tracking-widest">at the marriage of their daughter</p>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-3xl md:text-4xl font-light text-white mb-2" style={{ fontFamily: 'Georgia, serif', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                    Aarthi Muthaiya
                  </h4>
                  <p className="text-yellow-200 text-sm tracking-wide">Bride</p>
                </div>
              </div>

              {/* Groom's Family */}
              <div className="text-center">
                <div className="mb-8">
                  <Users className="w-12 h-12 text-yellow-300 mx-auto mb-4 icon-glow" />
                  <h3 className="text-xl font-medium text-white mb-4 tracking-wide" style={{ fontFamily: 'Georgia, serif', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>
                    Mr. & Mrs. Ezhumalai
                  </h3>
                  <div className="w-16 h-px bg-yellow-300 mx-auto mb-6 line-glow"></div>
                  <p className="text-yellow-200 text-sm uppercase tracking-widest mb-2">Request the pleasure of your company</p>
                  <p className="text-yellow-200 text-sm uppercase tracking-widest">at the marriage of their son</p>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-3xl md:text-4xl font-light text-white mb-2" style={{ fontFamily: 'Georgia, serif', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                    Dinesh Ezhumalai
                  </h4>
                  <p className="text-yellow-200 text-sm tracking-wide">Groom</p>
                </div>
              </div>
            </div>

            {/* Union Symbol with Golden Enhancement */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-8">
                <div className="w-20 h-px bg-gradient-to-r from-transparent to-yellow-300 line-glow"></div>
                <div className="w-8 h-8 rounded-full border-2 border-yellow-300 flex items-center justify-center union-symbol">
                  <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
                </div>
                <div className="w-20 h-px bg-gradient-to-r from-yellow-300 to-transparent line-glow"></div>
              </div>
              <p className="text-yellow-200 text-sm mt-4 tracking-widest uppercase">United in Marriage</p>
            </div>

            {/* Event Details - Professional Layout */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Wedding Ceremony */}
              <div 
                className="event-card backdrop-blur-lg rounded-xl p-8 border border-yellow-300/30 cursor-pointer transform hover:scale-[1.02] transition-all duration-300"
                onClick={() => openModal('wedding')}
              >
                <div className="text-center">
                  <Calendar className="w-12 h-12 text-yellow-300 mx-auto mb-6 icon-glow" />
                  <h3 className="text-2xl font-medium text-white mb-6 tracking-wide" style={{ fontFamily: 'Georgia, serif', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>
                    Wedding Ceremony
                  </h3>
                  <div className="space-y-3 text-yellow-100">
                    <div className="flex items-center justify-center">
                      <Clock className="w-5 h-5 mr-3" />
                      <span className="font-light">4:30 AM - 6:30 AM</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <MapPin className="w-5 h-5 mr-3" />
                      <span className="font-light">Thirumalai, Tirupati</span>
                    </div>
                  </div>
                  <div className="mt-6 w-12 h-px bg-yellow-300 mx-auto line-glow"></div>
                </div>
              </div>

              {/* Reception */}
              <div 
                className="event-card backdrop-blur-lg rounded-xl p-8 border border-yellow-300/30 cursor-pointer transform hover:scale-[1.02] transition-all duration-300"
                onClick={() => openModal('reception')}
              >
                <div className="text-center">
                  <Star className="w-12 h-12 text-yellow-300 mx-auto mb-6 icon-glow" />
                  <h3 className="text-2xl font-medium text-white mb-6 tracking-wide" style={{ fontFamily: 'Georgia, serif', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>
                    Wedding Reception
                  </h3>
                  <div className="space-y-3 text-yellow-100">
                    <div className="flex items-center justify-center">
                      <Clock className="w-5 h-5 mr-3" />
                      <span className="font-light">6:00 PM onwards</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <MapPin className="w-5 h-5 mr-3" />
                      <span className="font-light">SK Mahal, Ariyanachi</span>
                    </div>
                  </div>
                  <div className="mt-6 w-12 h-px bg-yellow-300 mx-auto line-glow"></div>
                </div>
              </div>
            </div>

            {/* RSVP Section */}
            <div className="text-center">
              <div className="rsvp-card backdrop-blur-lg rounded-xl p-8 border border-yellow-300/30">
                <h3 className="text-xl font-medium text-white mb-4 tracking-wide" style={{ fontFamily: 'Georgia, serif', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>
                  RSVP Required
                </h3>
                <p className="text-yellow-200 text-sm mb-6 leading-relaxed">
                  Your presence would be the greatest gift. Kindly confirm your attendance by responding at your earliest convenience.
                </p>
                <div className="flex justify-center space-x-8">
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 text-yellow-300 mr-2" />
                    <span className="text-yellow-100 text-sm">+44 XXX XXX XXXX</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 text-yellow-300 mr-2" />
                    <span className="text-yellow-100 text-sm">wedding@example.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Closing */}
          <div className="text-center">
            <div className="closing-card backdrop-blur-lg rounded-xl p-8 border border-yellow-300/30">
              <h3 className="text-2xl font-light text-white mb-4 tracking-wide" style={{ fontFamily: 'Georgia, serif', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>
                With Warm Regards
              </h3>
              <p className="text-yellow-200 text-sm leading-relaxed max-w-2xl mx-auto">
                We look forward to sharing this momentous occasion with you and creating memories that will last a lifetime. 
                Your presence will make our celebration complete.
              </p>
              <div className="mt-8 flex justify-center">
                <div className="w-24 h-px bg-gradient-to-r from-transparent via-yellow-300 to-transparent line-glow"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Modals with Golden Accents */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="modal-content bg-white rounded-2xl p-12 max-w-2xl w-full relative shadow-2xl border border-yellow-200/50">
            <button 
              onClick={closeModal}
              className="absolute top-6 right-6 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {showModal === 'wedding' && (
              <div className="text-center">
                <Calendar className="w-16 h-16 text-yellow-600 mx-auto mb-8 modal-icon" />
                <h3 className="text-3xl font-light mb-8 text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
                  Wedding Ceremony Details
                </h3>
                <div className="space-y-6 text-gray-700">
                  <div>
                    <h4 className="text-lg font-medium mb-2 text-yellow-700">Date & Time</h4>
                    <p className="flex items-center justify-center text-gray-600">
                      <Clock className="w-5 h-5 mr-3 text-yellow-600" />
                      4:30 AM - 6:30 AM
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium mb-2 text-yellow-700">Venue</h4>
                    <p className="flex items-center justify-center text-gray-600">
                      <MapPin className="w-5 h-5 mr-3 text-yellow-600" />
                      Sacred Temple of Thirumalai, Tirupati
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium mb-2 text-yellow-700">Divine Blessing</h4>
                    <p className="text-gray-600 italic">Blessed by Sri Venkateswara</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium mb-2 text-yellow-700">Dress Code</h4>
                    <p className="text-gray-600">Traditional Indian Attire Preferred</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium mb-2 text-yellow-700">Special Note</h4>
                    <p className="text-gray-600 italic">
                      The ceremony will be conducted according to traditional Hindu customs. 
                      Please arrive 15 minutes prior to commencement.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {showModal === 'reception' && (
              <div className="text-center">
                <Star className="w-16 h-16 text-yellow-600 mx-auto mb-8 modal-icon" />
                <h3 className="text-3xl font-light mb-8 text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
                  Reception Celebration
                </h3>
                <div className="space-y-6 text-gray-700">
                  <div>
                    <h4 className="text-lg font-medium mb-2 text-yellow-700">Date & Time</h4>
                    <p className="flex items-center justify-center text-gray-600">
                      <Clock className="w-5 h-5 mr-3 text-yellow-600" />
                      6:00 PM onwards
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium mb-2 text-yellow-700">Venue</h4>
                    <p className="flex items-center justify-center text-gray-600">
                      <MapPin className="w-5 h-5 mr-3 text-yellow-600" />
                      SK Mahal, Ariyanachi
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium mb-2 text-yellow-700">Evening Programme</h4>
                    <div className="text-gray-600 space-y-2">
                      <p>• Welcome Reception & Refreshments</p>
                      <p>• Traditional Music & Entertainment</p>
                      <p>• Multi-cuisine Dinner</p>
                      <p>• Cultural Performances</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium mb-2 text-yellow-700">Dress Code</h4>
                    <p className="text-gray-600">Semi-Formal / Cocktail Attire</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default WeddingInvitation;