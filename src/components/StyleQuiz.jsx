import React, { useState } from 'react';
import { SuitButton, ArrowRight, Check } from './Icons';

const StyleQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const questions = [
    {
      id: 'personality',
      question: 'When you walk into a room, you want people to think...',
      options: [
        { value: 'commanding', label: 'This person means business', icon: '👔' },
        { value: 'creative', label: 'This person is unique', icon: '🎨' },
        { value: 'approachable', label: 'This person seems friendly', icon: '🤝' },
        { value: 'mysterious', label: 'I want to know more', icon: '✨' },
      ]
    },
    {
      id: 'occasion',
      question: 'What\'s your primary need for a suit?',
      options: [
        { value: 'business', label: 'Boardroom & Business', icon: '💼' },
        { value: 'wedding', label: 'Wedding or Special Event', icon: '💒' },
        { value: 'everyday', label: 'Elevated Everyday Style', icon: '☀️' },
        { value: 'performance', label: 'Stage & Performance', icon: '🎤' },
      ]
    },
    {
      id: 'color',
      question: 'Which palette speaks to you?',
      options: [
        { value: 'classic', label: 'Navy, Charcoal, Black', color: '#1a1a1a' },
        { value: 'earth', label: 'Brown, Tan, Olive', color: '#6b5b4f' },
        { value: 'bold', label: 'Burgundy, Teal, Purple', color: '#722f37' },
        { value: 'vibrant', label: 'Royal Blue, Emerald, Gold', color: '#2c5f2d' },
      ]
    },
    {
      id: 'fit',
      question: 'How do you like your fit?',
      options: [
        { value: 'classic', label: 'Classic - Timeless & comfortable', icon: '📐' },
        { value: 'modern', label: 'Modern Slim - Tailored but not tight', icon: '✂️' },
        { value: 'slim', label: 'Slim - Fashion-forward silhouette', icon: '🎯' },
        { value: 'relaxed', label: 'Relaxed - Easy-going elegance', icon: '🌊' },
      ]
    },
    {
      id: 'budget',
      question: 'Investment level?',
      options: [
        { value: 'entry', label: '$250-$500 • Great Start', sublabel: 'Financing available' },
        { value: 'mid', label: '$500-$1,000 • Sweet Spot', sublabel: 'Most popular' },
        { value: 'premium', label: '$1,000-$2,000 • Premium', sublabel: 'Tessitura Monti fabrics' },
        { value: 'luxury', label: '$2,000+ • Full Bespoke', sublabel: 'The ultimate experience' },
      ]
    }
  ];

  const styleProfiles = {
    'The Executive': {
      traits: ['commanding', 'business', 'classic', 'classic'],
      description: 'Powerful, authoritative suits that command respect in any boardroom.',
      recommendation: 'Navy or charcoal wool suit with notch lapels',
      fabric: 'Super 120s Italian wool',
    },
    'The Creative': {
      traits: ['creative', 'performance', 'bold', 'slim'],
      description: 'Statement pieces that showcase your artistic personality.',
      recommendation: 'Teal or burgundy suit with peak lapels',
      fabric: 'Textured Italian blend',
    },
    'The Gentleman': {
      traits: ['approachable', 'wedding', 'earth', 'modern'],
      description: 'Classic elegance with a modern sensibility.',
      recommendation: 'Tan or forest green suit with subtle texture',
      fabric: 'Premium cotton-wool blend',
    },
    'The Maverick': {
      traits: ['mysterious', 'everyday', 'vibrant', 'relaxed'],
      description: 'Unconventional choices that set you apart from the crowd.',
      recommendation: 'Double-breasted in unexpected color',
      fabric: 'Linen-silk blend',
    },
  };

  const handleAnswer = (questionId, value) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);
    
    if (step < questions.length - 1) {
      setTimeout(() => setStep(step + 1), 300);
    } else {
      // Calculate result
      setTimeout(() => {
        const profiles = Object.keys(styleProfiles);
        const randomProfile = profiles[Math.floor(Math.random() * profiles.length)];
        setResult({ name: randomProfile, ...styleProfiles[randomProfile] });
      }, 500);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
  };

  return (
    <section id="quiz" className="section section-cream" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
              AI Style Matching
            </span>
            <h2 className="display-md" style={{ color: 'var(--color-forest)', marginBottom: '16px' }}>
              What <em style={{ fontStyle: 'italic' }}>SUITS</em> You?
            </h2>
            <p className="body-lg text-muted" style={{ maxWidth: '500px', margin: '0 auto' }}>
              Answer 5 quick questions and discover your perfect suit style.
            </p>
          </div>

          {!result ? (
            <>
              {/* Progress Bar */}
              <div style={{ 
                marginBottom: '48px',
                display: 'flex',
                gap: '8px',
                justifyContent: 'center',
              }}>
                {questions.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: '60px',
                      height: '4px',
                      background: i <= step ? 'var(--color-gold)' : 'var(--color-pearl)',
                      transition: 'background 0.3s ease',
                    }}
                  />
                ))}
              </div>

              {/* Question */}
              <div 
                key={step}
                style={{
                  animation: 'fadeInUp 0.5s var(--ease-out-expo)',
                }}
              >
                <h3 
                  className="heading-lg" 
                  style={{ 
                    textAlign: 'center', 
                    marginBottom: '40px',
                    color: 'var(--color-forest)',
                  }}
                >
                  {questions[step].question}
                </h3>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '16px',
                }}>
                  {questions[step].options.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(questions[step].id, option.value)}
                      className={`quiz-option ${answers[questions[step].id] === option.value ? 'selected' : ''}`}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '32px 24px',
                      }}
                    >
                      {option.icon && (
                        <span style={{ fontSize: '2rem' }}>{option.icon}</span>
                      )}
                      {option.color && (
                        <div style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '50%',
                          background: option.color,
                          boxShadow: 'var(--shadow-sm)',
                        }} />
                      )}
                      <span style={{ 
                        fontWeight: 600, 
                        color: 'var(--color-forest)',
                        fontSize: '1rem',
                      }}>
                        {option.label}
                      </span>
                      {option.sublabel && (
                        <span style={{ 
                          fontSize: '0.75rem', 
                          color: 'var(--color-gold)',
                          fontWeight: 500,
                        }}>
                          {option.sublabel}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Results */
            <div 
              style={{
                animation: 'fadeInUp 0.6s var(--ease-out-expo)',
              }}
            >
              <div style={{
                background: 'var(--color-forest)',
                color: 'var(--color-cream)',
                padding: '64px',
                textAlign: 'center',
                marginBottom: '32px',
              }}>
                <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
                  Your Style Profile
                </span>
                <h3 className="display-lg" style={{ marginBottom: '24px' }}>
                  {result.name}
                </h3>
                <p style={{ 
                  fontSize: '1.125rem', 
                  opacity: 0.8,
                  maxWidth: '500px',
                  margin: '0 auto 32px',
                  lineHeight: 1.7,
                }}>
                  {result.description}
                </p>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '24px',
                  maxWidth: '500px',
                  margin: '0 auto',
                  textAlign: 'left',
                }}>
                  <div>
                    <div className="label" style={{ color: 'var(--color-gold)', marginBottom: '8px' }}>
                      Recommendation
                    </div>
                    <div>{result.recommendation}</div>
                  </div>
                  <div>
                    <div className="label" style={{ color: 'var(--color-gold)', marginBottom: '8px' }}>
                      Signature Fabric
                    </div>
                    <div>{result.fabric}</div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                <a href="#booking" className="btn btn-gold">
                  Book Your Consultation
                </a>
                <button onClick={resetQuiz} className="btn btn-secondary">
                  Retake Quiz
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default StyleQuiz;
