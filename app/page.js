'use client'

import { useState } from 'react'

export default function Home() {
  const [count, setCount] = useState(0)

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <main style={{
        textAlign: 'center',
        color: 'white',
        maxWidth: '800px'
      }}>
        <h1 style={{
          fontSize: '4rem',
          marginBottom: '1rem',
          fontWeight: '700',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          Welcome
        </h1>

        <p style={{
          fontSize: '1.5rem',
          marginBottom: '2rem',
          opacity: '0.95'
        }}>
          A modern, interactive website built with Next.js
        </p>

        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          padding: '3rem',
          marginBottom: '2rem',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
        }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>
            Interactive Counter
          </h2>

          <div style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            margin: '2rem 0',
            padding: '1rem',
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '10px'
          }}>
            {count}
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button
              onClick={() => setCount(count - 1)}
              style={{
                padding: '1rem 2rem',
                fontSize: '1.2rem',
                background: 'rgba(255,255,255,0.9)',
                color: '#667eea',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              - Decrease
            </button>

            <button
              onClick={() => setCount(0)}
              style={{
                padding: '1rem 2rem',
                fontSize: '1.2rem',
                background: 'rgba(255,255,255,0.3)',
                color: 'white',
                border: '2px solid white',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              Reset
            </button>

            <button
              onClick={() => setCount(count + 1)}
              style={{
                padding: '1rem 2rem',
                fontSize: '1.2rem',
                background: 'rgba(255,255,255,0.9)',
                color: '#764ba2',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              + Increase
            </button>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginTop: '2rem'
        }}>
          {['Fast', 'Modern', 'Responsive'].map((feature) => (
            <div
              key={feature}
              style={{
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                padding: '1.5rem',
                borderRadius: '15px',
                fontSize: '1.3rem',
                fontWeight: '600'
              }}
            >
              ✨ {feature}
            </div>
          ))}
        </div>
      </main>

      <footer style={{
        marginTop: '3rem',
        opacity: '0.8',
        fontSize: '0.9rem'
      }}>
        Built with Next.js & React
      </footer>
    </div>
  )
}
