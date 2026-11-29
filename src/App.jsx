import { useState } from 'react'
import { supabase } from './supabase'

/* ========== PALITAN MO LAHAT NG NASA ITAAS NA ITO ========== */
const BUSINESS = 'Unison Apartment (Bedspace) Rental'
const HEADLINE = 'A clean, safe, and affordable place to stay in Indang, Cavite.'
const SUBHEAD = 'Rooms, bedspaces, and short or long-term stays with water, power, and Wi-Fi ready for you.'
const ADDRESS = 'St. Agatha Village, Bgy. Kaytapos, Indang, Cavite, Philippines' // ilagay ang kumpletong address
const HOURS = 'Open daily, 8:00 AM to 5:00 PM'
const PHONE = '0956 663 8706 / 0977 068 2813'
const FACEBOOK_URL = 'https://www.facebook.com/uarmagt/'

// Accommodation: price = placeholder
const accommodation = [
  { name: 'Shared Room', price: 'From PHP 3,000.00 / month' },
  { name: 'Bedspace Rental', price: 'From PHP 1,800.00 / month' },
  { name: 'Transient Stay', price: 'From PHP 150.00 / night' },
  { name: 'Monthly Rental', price: 'From PHP 2,200.00 / month' },
  { name: 'Long-term Rental', price: 'From PHP 2,000.00 / month' },
]

const utilities = [
  'Water Supply', 'Electricity', 'Wi-Fi / Internet',
  'Laundry Area', 'Bathroom Facilities', 'Cleaning Services',
]

const lifestyle = ['CCTV Monitoring', 'Visitor Management', 'Parcel Receiving', 'Drinking Water']

const optionalPaid = [
  { name: 'Bed Sheet Replacement', price: 'PHP 100' },
  { name: 'Foam Bed', price: 'One time Fee of PHP 300' },
  { name: 'Short-term Extension', price: 'PHP 200 / day' },
  { name: 'Drinking Water', price: 'PHP 60 / Delivery of gallon' },
]

const gallery = ['Shared Room 2P', 'Shared Room 4P', 'Shared Room 6P', 'Bathroom', 'Common Area', 'Exterior']
/* =========================================================== */

const bookingOptions = [...accommodation.map((a) => a.name)]

// Petsa ngayon (local time) para hindi makapili ng nakaraang araw
const today = new Date().toLocaleDateString('en-CA')

function goBook(e) {
  if (e) e.preventDefault()
  document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
}

export default function App() {
  // 'idle' | 'sending' | 'sent' | 'error'
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    const f = new FormData(form)
    setStatus('sending')

    const { error } = await supabase.from('bookings').insert({
      name: String(f.get('name')).trim(),
      phone: String(f.get('phone')).trim(),
      service: f.get('service'),
      preferred_date: f.get('date'),
    })

    if (error) {
      console.error(error)
      setStatus('error')
    } else {
      form.reset()
      setStatus('sent')
    }
  }

  return (
    <>
      <header className="nav">
        <a className="brand" href="#top">{BUSINESS}</a>
        <button className="btn btn-green btn-small" onClick={goBook}>Inquire Now</button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <p className="tag">Indang, Cavite</p>
            <h1>{HEADLINE}</h1>
            <p className="lead">{SUBHEAD}</p>
            <button className="btn btn-green" onClick={goBook}>Inquire Now</button>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>Accommodation Services</h2>
            <div className="grid">
              {accommodation.map((a) => (
                <article className="card" key={a.name}>
                  <h3>{a.name}</h3>
                  <p className="price">{a.price}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="wrap">
            <h2>Utilities and Essential Services</h2>
            <ul className="chips">
              {utilities.map((u) => <li key={u}>{u}</li>)}
            </ul>

            <h2 className="gap">Convenience and Lifestyle Services</h2>
            <ul className="chips">
              {lifestyle.map((u) => <li key={u}>{u}</li>)}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>Optional Paid Services</h2>
            <div className="grid">
              {optionalPaid.map((o) => (
                <article className="card paid" key={o.name}>
                  <h3>{o.name}</h3>
                  <p className="price red">{o.price}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="wrap">
            <h2>Gallery</h2>
            <div className="gallery">
              {gallery.map((g, i) => (
                <div className={'shot s' + (i + 1)} key={g}><span>{g}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section book" id="book">
          <div className="wrap narrow">
            <h2>Send your Prefered stay and we will call you back.</h2>
            {status === 'sent' ? (
              <p className="lead">
                Thank you! We received your booking request and will contact you soon.
                For urgent concerns, call us at {PHONE}.
              </p>
            ) : (
              <form onSubmit={handleSubmit}>
                <label>Full name
                  <input name="name" required type="text" minLength={2} maxLength={100} placeholder="Juan Dela Cruz" />
                </label>
                <label>Phone number
                  <input name="phone" required type="tel" minLength={7} maxLength={20} placeholder="09XX XXX XXXX" />
                </label>
                <label>Service
                  <select name="service" defaultValue="" required>
                    <option value="" disabled>Choose one</option>
                    {bookingOptions.map((o, i) => <option key={o + i}>{o}</option>)}
                  </select>
                </label>
                <label>Preferred date
                  <input name="date" required type="date" min={today} />
                </label>
                <button className="btn btn-green" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : 'Send booking request'}
                </button>
                {status === 'error' && (
                  <p role="alert">Something went wrong. Please try again or call us at {PHONE}.</p>
                )}
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap foot">
          <div>
            <strong>{BUSINESS}</strong>
            <p>{ADDRESS}</p>
            <p>{HOURS}</p>
          </div>
          <div>
            <p>Phone: {PHONE}</p>
            <p><a href={FACEBOOK_URL} target="_blank" rel="noreferrer">Visit our Facebook page</a></p>
          </div>
        </div>
      </footer>
    </>
  )
}
