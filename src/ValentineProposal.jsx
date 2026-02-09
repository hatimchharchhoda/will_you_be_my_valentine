import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function ValentineProposal() {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noSize, setNoSize] = useState(1);
  const [noAttempts, setNoAttempts] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [yesSize, setYesSize] = useState(1);

  const handleNoHover = () => {
    const attempts = noAttempts + 1;
    setNoAttempts(attempts);
    
    // Make Yes button grow with each attempt
    setYesSize(1 + attempts * 0.15);
    
    let randomX, randomY;
    
    if (attempts < 6) {
      // First 6 attempts: move randomly around the screen with increasing distance
      const maxX = 250 + attempts * 50;
      const maxY = 200 + attempts * 30;
      randomX = Math.random() * maxX - maxX / 2;
      randomY = Math.random() * maxY - maxY / 2;
    } else if (attempts < 10) {
      // Attempts 7-10: move even more frantically
      const maxX = 400;
      const maxY = 300;
      randomX = Math.random() * maxX - maxX / 2;
      randomY = Math.random() * maxY - maxY / 2;
    } else {
      // After 10 attempts: move closer to Yes button position and shrink rapidly
      randomX = -10 - (Math.random() * 30);
      randomY = -5 - (Math.random() * 15);
    }
    
    setNoPosition({ x: randomX, y: randomY });
    
    // Shrink the button more gradually - disappears after 12 attempts
    const newSize = Math.max(0.02, 1 - attempts * 0.08);
    setNoSize(newSize);
  };

  const getEncouragementText = () => {
    if (noAttempts === 1) return "Oh no! Give it another thought... 🥺";
    if (noAttempts === 2) return "Please? It would make me so happy! 💖";
    if (noAttempts === 3) return "Come on, you know you want to! 🌹";
    if (noAttempts === 4) return "I really hope you'll say yes... 💕";
    if (noAttempts === 5) return "The Yes button looks pretty good, doesn't it? 😊";
    if (noAttempts === 6) return "You're making this harder than it needs to be! 😅";
    if (noAttempts === 7) return "Just click Yes already! 💝";
    if (noAttempts === 8) return "I believe in us! Say yes! ✨";
    if (noAttempts === 9) return "Almost there... you know what to do! 💗";
    if (noAttempts >= 10) return "The universe wants you to say YES! 😊💕✨";
    return "";
  };

  const handleYesClick = () => {
    setAccepted(true);
    // Create celebratory hearts
    const newHearts = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setHearts(newHearts);
  };

  if (accepted) {
    return (
      <div style={styles.successScreen}>
        {/* Floating hearts animation */}
        {hearts.map((heart) => (
          <div
            key={heart.id}
            style={{
              ...styles.floatingHeart,
              left: `${heart.x}%`,
              animationDelay: `${heart.delay}s`,
            }}
          >
            <Heart style={styles.heartWhite} size={Math.random() * 30 + 20} />
          </div>
        ))}
        
        <div style={styles.successCard}>
          <div style={styles.successIconContainer}>
            <Heart style={styles.mainHeart} size={80} />
            <Sparkles style={styles.sparkle} size={32} />
          </div>
          
          <h1 style={styles.successTitle}>
            Yay! 🎉
          </h1>
          
          <p style={styles.successSubtitle}>
            I knew you'd say yes, Driti! 💕
          </p>
          
          <div style={styles.gifContainer}>
            <img 
              src="https://imgs.search.brave.com/opFSQmMiz2A4_NYiPHHRlzoNEXLbEXMiIw3TX9E3H8k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS50ZW5vci5jb20v/eGZrbGo1QkRIQ29B/QUFBTS9oYXBweS1k/YW5jZS1naWYuZ2lm.gif"
              alt="Celebration"
              style={styles.gif}
            />
          </div>
          
          <p style={styles.successMessage}>
            You just made me the happiest person! ❤️<br />
            Can't wait to celebrate this Valentine's Day with you! 🌹
          </p>
          
          <div style={styles.bottomHearts}>
            <Heart style={{...styles.pinkHeart, animationDelay: '0s'}} size={32} />
            <Heart style={{...styles.redHeart, animationDelay: '0.2s'}} size={32} />
            <Heart style={{...styles.pinkHeart, animationDelay: '0.4s'}} size={32} />
          </div>
        </div>

        <style>{styles.animations}</style>
      </div>
    );
  }

  return (
    <div style={styles.mainScreen}>
      {/* Animated background hearts */}
      <div style={styles.backgroundContainer}>
        {[...Array(15)].map((_, i) => (
          <Heart
            key={i}
            style={{
              ...styles.bgHeart,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 10}s`,
            }}
            size={Math.random() * 60 + 30}
          />
        ))}
      </div>

      <div style={styles.cardContainer}>
        <div style={styles.card}>
          {/* Header with sparkles */}
          <div style={styles.header}>
            <div style={styles.headerIcons}>
              <Sparkles style={styles.yellowSparkle} size={32} />
              <Heart style={styles.redHeartPulse} size={48} />
              <Sparkles style={styles.yellowSparkle} size={32} />
            </div>
            
            <h1 style={styles.mainTitle}>
              Hey Driti! 💝
            </h1>
            
            <div style={styles.divider}></div>
          </div>

          {/* Main question */}
          <div style={styles.questionSection}>
            <p style={styles.question}>
              Will you be my Valentine? 🌹
            </p>
            <p style={styles.subText}>
              I promise to make it special! ✨
            </p>
          </div>

          {/* Buttons container */}
          <div style={styles.buttonsContainer}>
            {/* Yes Button - grows with each No attempt */}
            <button
              onClick={handleYesClick}
              style={{
                ...styles.yesButton,
                transform: `scale(${yesSize})`,
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = `scale(${yesSize * 1.1})`}
              onMouseLeave={(e) => e.currentTarget.style.transform = `scale(${yesSize})`}
            >
              <span style={styles.buttonText}>Yes! 💕</span>
            </button>

            {/* No Button - starts visible, then becomes absolute after first hover */}
            <button
              onMouseEnter={handleNoHover}
              onClick={handleNoHover}
              onTouchStart={handleNoHover}
              style={{
                ...(noAttempts === 0 ? styles.noButtonInitial : styles.noButton),
                transform: noAttempts > 0 ? `translate(${noPosition.x}px, ${noPosition.y}px) scale(${noSize})` : 'none',
                opacity: noAttempts > 0 && noSize < 0.15 ? 0.2 : 1,
                zIndex: noAttempts > 0 && noSize < 0.15 ? 1 : 10,
                cursor: noSize < 0.15 ? 'not-allowed' : 'pointer',
              }}
            >
              {noAttempts >= 8 ? '???' : 'No 😢'}
            </button>
          </div>

          {/* Encouragement text - always show when attempts > 0 */}
          {noAttempts > 0 && (
            <p style={noAttempts >= 7 ? styles.encouragementStrong : styles.encouragement}>
              {getEncouragementText()}
            </p>
          )}

          {/* Decorative hearts at bottom */}
          <div style={styles.decorativeHearts}>
            {[...Array(5)].map((_, i) => (
              <Heart
                key={i}
                style={{
                  ...styles.smallPinkHeart,
                  animationDelay: `${i * 0.2}s`,
                }}
                size={20}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{styles.animations}</style>
    </div>
  );
}

const styles = {
  // Main screens
  mainScreen: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f9a8d4 0%, #d8b4fe 50%, #fca5a5 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem',
    overflow: 'hidden',
    position: 'relative',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  
  successScreen: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #fb7185 0%, #f87171 50%, #fb7185 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  
  // Background elements
  backgroundContainer: {
    position: 'absolute',
    inset: '0',
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  
  bgHeart: {
    position: 'absolute',
    color: 'rgba(255, 255, 255, 0.2)',
    fill: 'rgba(255, 255, 255, 0.2)',
    animation: 'float-slow linear infinite',
  },
  
  // Card containers
  cardContainer: {
    position: 'relative',
    zIndex: 10,
    maxWidth: '42rem',
    width: '100%',
  },
  
  card: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(12px)',
    borderRadius: '1.5rem',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    padding: '3rem 2rem',
    transition: 'transform 0.3s',
  },
  
  successCard: {
    textAlign: 'center',
    zIndex: 10,
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(8px)',
    borderRadius: '1.5rem',
    padding: '3rem',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.3)',
    maxWidth: '42rem',
    margin: '0 1rem',
    animation: 'bounce-in 0.6s ease-out',
  },
  
  // Header
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  
  headerIcons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '0.5rem',
    marginBottom: '1rem',
  },
  
  yellowSparkle: {
    color: '#facc15',
    fill: '#facc15',
    animation: 'pulse 1.5s infinite',
  },
  
  redHeartPulse: {
    color: '#ef4444',
    fill: '#ef4444',
    animation: 'pulse 1.5s infinite',
  },
  
  mainTitle: {
    fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
    fontWeight: 'bold',
    background: 'linear-gradient(to right, #db2777, #ef4444, #a855f7)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '1rem',
    backgroundSize: '200% auto',
    animation: 'gradient 3s ease infinite',
  },
  
  divider: {
    width: '6rem',
    height: '0.25rem',
    background: 'linear-gradient(to right, #ec4899, #ef4444)',
    margin: '0 auto',
    borderRadius: '9999px',
  },
  
  // Question section
  questionSection: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  
  question: {
    fontSize: 'clamp(1.5rem, 4vw, 2.25rem)',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '1rem',
    lineHeight: '1.3',
  },
  
  subText: {
    fontSize: '1.125rem',
    color: '#4b5563',
  },
  
  // Buttons
  buttonsContainer: {
    display: 'flex',
    flexDirection: 'row',
    gap: '1.5rem',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    minHeight: '120px',
    flexWrap: 'wrap',
  },
  
  yesButton: {
    position: 'relative',
    background: 'linear-gradient(to right, #ec4899, #ef4444)',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '1.5rem',
    padding: '1.5rem 3rem',
    borderRadius: '9999px',
    border: 'none',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    transition: 'all 0.3s',
    zIndex: 20,
  },
  
  buttonText: {
    position: 'relative',
    zIndex: 10,
  },
  
  noButtonInitial: {
    position: 'relative',
    background: '#d1d5db',
    color: '#374151',
    fontWeight: 'bold',
    fontSize: '1.5rem',
    padding: '1.5rem 3rem',
    borderRadius: '9999px',
    border: 'none',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    transition: 'all 0.3s ease-out',
  },
  
  noButton: {
    position: 'absolute',
    background: '#d1d5db',
    color: '#374151',
    fontWeight: 'bold',
    fontSize: '1.5rem',
    padding: '1.5rem 3rem',
    borderRadius: '9999px',
    border: 'none',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    transition: 'all 0.3s ease-out',
  },
  
  // Encouragement text
  encouragement: {
    textAlign: 'center',
    marginTop: '2rem',
    fontSize: '1.125rem',
    color: '#4b5563',
    animation: 'pulse 1.5s infinite',
  },
  
  encouragementStrong: {
    textAlign: 'center',
    marginTop: '2rem',
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#db2777',
    animation: 'shake 0.5s infinite',
  },
  
  // Decorative hearts
  decorativeHearts: {
    marginTop: '2rem',
    display: 'flex',
    justifyContent: 'center',
    gap: '0.75rem',
  },
  
  smallPinkHeart: {
    color: '#f9a8d4',
    fill: '#f9a8d4',
    animation: 'pulse 1.5s infinite',
  },
  
  // Success screen elements
  successIconContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '1.5rem',
    position: 'relative',
  },
  
  mainHeart: {
    color: '#ef4444',
    fill: '#ef4444',
    animation: 'pulse 1.5s infinite',
  },
  
  sparkle: {
    position: 'absolute',
    top: '-0.5rem',
    right: '-0.5rem',
    color: '#facc15',
    fill: '#facc15',
    animation: 'spin-slow 3s linear infinite',
  },
  
  successTitle: {
    fontSize: '3rem',
    fontWeight: 'bold',
    background: 'linear-gradient(to right, #db2777, #ef4444)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '1rem',
    animation: 'pulse 1.5s infinite',
  },
  
  successSubtitle: {
    fontSize: '1.875rem',
    color: '#1f2937',
    marginBottom: '1.5rem',
    fontWeight: '600',
  },
  
  gifContainer: {
    marginBottom: '2rem',
  },
  
  gif: {
    width: '16rem',
    height: '16rem',
    objectFit: 'cover',
    borderRadius: '1rem',
    margin: '0 auto',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  },
  
  successMessage: {
    fontSize: '1.25rem',
    color: '#374151',
    lineHeight: '1.75',
  },
  
  bottomHearts: {
    marginTop: '2rem',
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
  },
  
  pinkHeart: {
    color: '#ec4899',
    fill: '#ec4899',
    animation: 'bounce 1s infinite',
  },
  
  redHeart: {
    color: '#ef4444',
    fill: '#ef4444',
    animation: 'bounce 1s infinite',
  },
  
  // Floating hearts
  floatingHeart: {
    position: 'absolute',
    bottom: '-10%',
    animation: 'float 6s linear infinite',
  },
  
  heartWhite: {
    color: 'white',
    fill: 'white',
    opacity: 0.7,
  },
  
  // Animations
  animations: `
    @keyframes float {
      0% {
        transform: translateY(0) rotate(0deg);
        opacity: 1;
      }
      100% {
        transform: translateY(-120vh) rotate(360deg);
        opacity: 0;
      }
    }
    
    @keyframes float-slow {
      0%, 100% {
        transform: translateY(0) rotate(0deg);
      }
      50% {
        transform: translateY(-20px) rotate(180deg);
      }
    }
    
    @keyframes bounce-in {
      0% {
        transform: scale(0);
        opacity: 0;
      }
      50% {
        transform: scale(1.1);
      }
      100% {
        transform: scale(1);
        opacity: 1;
      }
    }
    
    @keyframes spin-slow {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }
    
    @keyframes pulse {
      0%, 100% {
        opacity: 1;
        transform: scale(1);
      }
      50% {
        opacity: 0.8;
        transform: scale(1.05);
      }
    }
    
    @keyframes bounce {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-10px);
      }
    }
    
    @keyframes shake {
      0%, 100% {
        transform: translateX(0);
      }
      25% {
        transform: translateX(-5px);
      }
      75% {
        transform: translateX(5px);
      }
    }
    
    @keyframes gradient {
      0%, 100% {
        background-position: 0% 50%;
      }
      50% {
        background-position: 100% 50%;
      }
    }
    
    @media (min-width: 640px) {
      .buttonsContainer {
        flex-direction: row;
      }
    }
  `,
};