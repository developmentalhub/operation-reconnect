
'use client';

import { useMemo, useState } from 'react';
import styles from './page.module.css';

const sampleCards = [
  {
    category: 'CONVERSATION',
    number: '01',
    title: 'The unexpected question',
    challenge: 'Ask someone a question you have never asked them before.',
    extra: 'It could be about their favourite memory, a hidden talent, or something they have always wanted to try.',
    colour: 'coral',
  },
  {
    category: 'CONNECTION',
    number: '02',
    title: 'Make the first move',
    challenge: 'Start a conversation with someone you do not usually talk to.',
    extra: 'A simple hello can be the beginning of a much bigger connection.',
    colour: 'blue',
  },
  {
    category: 'COMMUNITY',
    number: '03',
    title: 'Level someone up',
    challenge: 'Do something today that helps someone feel included.',
    extra: 'Invite them to join in, introduce them to someone, or make space for their voice.',
    colour: 'yellow',
  },
];

const steps = [
  'The pack',
  'Preview cards',
  'Experience',
  'Date & details',
  'Review',
];

const WORKSHOP_CUTOFF = '2027-01-29';

function formatDate(value) {
  if (!value) return 'Not selected';

  return new Date(`${value}T12:00:00`).toLocaleDateString('en-AU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function ConnectedPage() {
  const [step, setStep] = useState(0);
  const [flipped, setFlipped] = useState({});
  const [experience, setExperience] = useState('webinar');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [school, setSchool] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState('1');

  const total = Math.max(1, Number(quantity) || 1) * 150;

  const today = useMemo(() => {
    const now = new Date();
    const local = new Date(
      now.getTime() - now.getTimezoneOffset() * 60000
    );
    return local.toISOString().slice(0, 10);
  }, []);

  const workshopAvailable = date
    ? date < WORKSHOP_CUTOFF
    : true;

  function chooseDate(value) {
    setDate(value);

    if (
      value >= WORKSHOP_CUTOFF &&
      experience === 'workshop'
    ) {
      setExperience('webinar');
    }
  }

  function nextStep() {
    if (step === 0) {
      const number = Number(quantity);

      if (!Number.isInteger(number) || number < 1) {
        alert('Please enter a valid number of resource packs.');
        return;
      }
    }

    if (
      step === 3 &&
      (
        !date ||
        !time ||
        !school.trim() ||
        !contact.trim() ||
        !email.trim()
      )
    ) {
      alert('Please complete your date, preferred time and contact details before continuing.');
      return;
    }

    setStep((current) => Math.min(current + 1, 4));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function previousStep() {
    setStep((current) => Math.max(current - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleCard(index) {
    setFlipped((current) => ({
      ...current,
      [index]: !current[index],
    }));
  }

  function submitEnquiry() {
    const packCount = Math.floor(Number(quantity));

    if (!Number.isInteger(packCount) || packCount < 1) {
      alert('Please enter a valid number of resource packs.');
      return;
    }

    const orderTotal = packCount * 150;

    const subject = encodeURIComponent(
      'CONNECTED. Resource Pack - Invoice Request'
    );

    const body = encodeURIComponent(
      `CONNECTED. RESOURCE PACK INVOICE REQUEST

School: ${school}
Contact: ${contact}
Email: ${email}

Number of resource packs: ${packCount}
Price per pack: $150 AUD
TOTAL: $${orderTotal.toLocaleString('en-AU')} AUD

Included experience: ${
        experience === 'webinar'
          ? '45-minute webinar'
          : '45-minute in-person workshop'
      }

Preferred date: ${formatDate(date)}
Preferred time: ${time}

Additional notes: ${notes || 'None'}

Please send an invoice for this order.

This is an invoice request, not a confirmed booking.`
    );

    window.location.href =
      `mailto:operationreconnecthp@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <main className={styles.page}>
      <nav className={styles.nav}>
        <a href="/" className={styles.logo}>
          OPERATION RECONNECT<span>.</span>
        </a>
        <a href="/" className={styles.navLink}>
          Back to website ↗
        </a>
      </nav>

      <div className={styles.checkout}>
        <div className={styles.checkoutTop}>
          <div>
            <span className={styles.eyebrow}>
              OPERATION RECONNECT PRESENTS
            </span>
            <h1>
              Get <span>CONNECTED.</span>
            </h1>
          </div>

          <div className={styles.stepCount}>
            STEP {step + 1} OF 5
          </div>
        </div>

        <div
          className={styles.progress}
          aria-label={`Step ${step + 1} of 5`}
        >
          {steps.map((item, index) => (
            <div className={styles.progressItem} key={item}>
              <div
                className={`${styles.progressBar} ${
                  index <= step ? styles.progressActive : ''
                }`}
              />
              <span className={index === step ? styles.currentStep : ''}>
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* STEP 1: THE PACK */}
        {step === 0 && (
          <section className={styles.stage}>
            <div className={styles.productGrid}>
              <div className={styles.productVisual}>
                <div className={styles.sticker}>
                  ONE CONVERSATION
                  <br />
                  AT A TIME.
                </div>

                <div className={styles.cardStack}>
                  <div className={`${styles.deckCard} ${styles.deckBack}`} />
                  <div className={`${styles.deckCard} ${styles.deckMiddle}`} />

                  <div className={`${styles.deckCard} ${styles.deckFront}`}>
                    <span>CONNECTED.</span>
                    <b>↗</b>
                    <strong>
                      MAKE
                      <br />
                      CONNECTION
                      <br />
                      HAPPEN.
                    </strong>
                    <small>50 CHALLENGES</small>
                  </div>
                </div>
              </div>

              <div className={styles.productInfo}>
                <span className={styles.sectionTag}>
                  THE SCHOOL RESOURCE PACK
                </span>

                <h2>
                  Less scrolling.
                  <br />
                  <span>More connecting.</span>
                </h2>

                <p className={styles.lead}>
                  A practical, interactive resource to help students
                  build stronger friendships, better conversations
                  and a more connected school community.
                </p>

                <div className={styles.price}>
                  $150 <small>AUD / PACK</small>
                </div>

                <ul className={styles.tickList}>
                  <li>All 50 CONNECTED. challenge cards</li>
                  <li>One 45-minute webinar or in-person workshop</li>
                  <li>Three themes: conversation, connection and community</li>
                </ul>

                <div className={styles.quantityBox}>
                  <label htmlFor="quantity">
                    How many resource packs?
                  </label>

                  <input
                    id="quantity"
                    type="number"
                    min="1"
                    step="1"
                    value={quantity}
                    onChange={(event) => {
                      setQuantity(event.target.value);
                    }}
                  />

                  <div className={styles.quantityTotal}>
                    <span>Order total</span>
                    <strong>
                      ${total.toLocaleString('en-AU')} AUD
                    </strong>
                  </div>
                </div>

                <p className={styles.finePrint}>
                  Request an invoice. No online payment required.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* STEP 2: PREVIEW CARDS */}
        {step === 1 && (
          <section className={styles.stage}>
            <div className={styles.stageHeading}>
              <span className={styles.sectionTag}>
                STEP 02 / TAKE A SNEAK PEEK
              </span>

              <h2>
                Three cards.
                <br />
                <span>Fifty possibilities.</span>
              </h2>

              <p>
                Tap each card to reveal its challenge.
                Your pack includes all 50 cards.
              </p>
            </div>

            <div className={styles.sampleGrid}>
              {sampleCards.map((card, index) => (
                <button
                  type="button"
                  key={card.number}
                  onClick={() => toggleCard(index)}
                  className={`${styles.sampleCard} ${styles[card.colour]} ${
                    flipped[index] ? styles.sampleFlipped : ''
                  }`}
                  aria-pressed={!!flipped[index]}
                >
                  {!flipped[index] ? (
                    <>
                      <div className={styles.sampleTop}>
                        <span>{card.category}</span>
                        <span>{card.number} / 50</span>
                      </div>

                      <div className={styles.sampleSymbol}>
                        {index === 0 ? '?' : index === 1 ? '↗' : '+'}
                      </div>

                      <h3>{card.title}</h3>

                      <span className={styles.tapHint}>
                        TAP TO REVEAL ↗
                      </span>
                    </>
                  ) : (
                    <>
                      <span className={styles.revealedLabel}>
                        YOUR CHALLENGE
                      </span>

                      <h3>{card.challenge}</h3>

                      <p>{card.extra}</p>

                      <span className={styles.tapHint}>
                        TAP TO FLIP BACK ↗
                      </span>
                    </>
                  )}
                </button>
              ))}
            </div>

            <p className={styles.sampleNote}>
              These are previews. The complete pack contains 50 challenges.
            </p>
          </section>
        )}

        {/* STEP 3: EXPERIENCE */}
        {step === 2 && (
          <section className={styles.stage}>
            <div className={styles.stageHeading}>
              <span className={styles.sectionTag}>
                STEP 03 / YOUR EXPERIENCE
              </span>

              <h2>
                How should we
                <br />
                <span>bring it to life?</span>
              </h2>

              <p>
                Every CONNECTED. pack includes one 45-minute experience.
                Choose the format that suits your school.
              </p>
            </div>

            <div className={styles.experienceGrid}>
              <button
                type="button"
                onClick={() => setExperience('webinar')}
                className={`${styles.experienceCard} ${
                  experience === 'webinar' ? styles.selected : ''
                }`}
              >
                <span className={styles.experienceIcon}>◉</span>
                <span className={styles.optionLabel}>OPTION 01</span>
                <h3>Live webinar</h3>
                <p>
                  A 45-minute online experience that students
                  can join from school.
                </p>
                <strong>
                  {experience === 'webinar'
                    ? '✓ SELECTED'
                    : 'CHOOSE WEBINAR ↗'}
                </strong>
              </button>

              <button
                type="button"
                onClick={() => setExperience('workshop')}
                disabled={!workshopAvailable}
                className={`${styles.experienceCard} ${styles.workshop} ${
                  experience === 'workshop' ? styles.selected : ''
                } ${!workshopAvailable ? styles.unavailable : ''}`}
              >
                <span className={styles.experienceIcon}>✳</span>
                <span className={styles.optionLabel}>OPTION 02</span>
                <h3>In-person workshop</h3>
                <p>
                  A 45-minute face-to-face experience delivered
                  at your school.
                </p>
                <strong>
                  {!workshopAvailable
                    ? 'NO LONGER AVAILABLE FOR THIS DATE'
                    : experience === 'workshop'
                      ? '✓ SELECTED'
                      : 'CHOOSE WORKSHOP ↗'}
                </strong>
                <small>
                  Must take place before 29 January 2027.
                </small>
              </button>
            </div>

            <p className={styles.infoNote}>
              Workshops are available for dates before 29 January 2027.
              Webinars are available for dates throughout the year.
            </p>
          </section>
        )}

        {/* STEP 4: DETAILS */}
        {step === 3 && (
          <section className={styles.stage}>
            <div className={styles.stageHeading}>
              <span className={styles.sectionTag}>
                STEP 04 / YOUR DETAILS
              </span>

              <h2>
                Let's find a time
                <br />
                <span>that works.</span>
              </h2>

              <p>
                Choose a preferred date and time. This is a request,
                not a confirmed booking. We'll contact you to confirm
                the details and arrange your invoice.
              </p>
            </div>

            <div className={styles.detailsGrid}>
              <div className={styles.detailsForm}>
                <label htmlFor="date">Preferred date</label>

                <input
                  id="date"
                  type="date"
                  min={today}
                  max={
                    experience === 'workshop'
                      ? '2027-01-28'
                      : undefined
                  }
                  value={date}
                  onChange={(event) => chooseDate(event.target.value)}
                />

                {experience === 'workshop' && (
                  <p className={styles.fieldHint}>
                    For an in-person workshop, choose a date
                    before 29 January 2027.
                  </p>
                )}

                <label htmlFor="time">Preferred time</label>
                <input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                />

                <label htmlFor="school">School name</label>
                <input
                  id="school"
                  type="text"
                  placeholder="Your school"
                  value={school}
                  onChange={(event) => setSchool(event.target.value)}
                />

                <label htmlFor="contact">Your name</label>
                <input
                  id="contact"
                  type="text"
                  placeholder="Your full name"
                  value={contact}
                  onChange={(event) => setContact(event.target.value)}
                />

                <label htmlFor="email">Contact email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@school.edu.au"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />

                <label htmlFor="notes">
                  Anything else we should know? <span>(optional)</span>
                </label>

                <textarea
                  id="notes"
                  rows="3"
                  placeholder="Optional notes about your school or preferred arrangements"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </div>

              <aside className={styles.sideSummary}>
                <span className={styles.sectionTag}>
                  YOUR SELECTION
                </span>

                <h3>CONNECTED<span>.</span></h3>

                <p>50 challenge cards per pack</p>
                <p>{quantity} resource pack(s)</p>
                <p>
                  45-minute {experience === 'webinar'
                    ? 'live webinar'
                    : 'in-person workshop'}
                </p>

                <div className={styles.sidePrice}>
                  ${total.toLocaleString('en-AU')} <small>AUD</small>
                </div>

                <p className={styles.finePrint}>
                  Invoice requested separately. Your preferred date
                  and time will be confirmed with you.
                </p>
              </aside>
            </div>
          </section>
        )}

        {/* STEP 5: REVIEW */}
        {step === 4 && (
          <section className={styles.stage}>
            <div className={styles.stageHeading}>
              <span className={styles.sectionTag}>
                STEP 05 / FINAL CHECK
              </span>

              <h2>
                Your CONNECTED.
                <br />
                <span>order preview.</span>
              </h2>

              <p>
                Check your selections below. You can go back to
                change anything before sending your invoice request.
              </p>
            </div>

            <div className={styles.reviewLayout}>
              <div className={styles.reviewCard}>
                <div className={styles.reviewHeader}>
                  <strong>YOUR RESOURCE PACK ORDER</strong>
                  <span>OPERATION RECONNECT</span>
                </div>

                <h3>CONNECTED<span>.</span></h3>

                <div className={styles.reviewLine}>
                  <span>Resource</span>
                  <strong>50 challenge cards per pack</strong>
                </div>

                <div className={styles.reviewLine}>
                  <span>Number of packs</span>
                  <strong>{quantity}</strong>
                </div>

                <div className={styles.reviewLine}>
                  <span>Price per pack</span>
                  <strong>$150 AUD</strong>
                </div>

                <div className={styles.reviewLine}>
                  <span>Included experience</span>
                  <strong>45 minutes</strong>
                </div>

                <div className={styles.reviewLine}>
                  <span>Format</span>
                  <strong>
                    {experience === 'webinar'
                      ? 'Live webinar'
                      : 'In-person workshop'}
                  </strong>
                </div>

                <div className={styles.reviewLine}>
                  <span>Preferred date</span>
                  <strong>{formatDate(date)}</strong>
                </div>

                <div className={styles.reviewLine}>
                  <span>Preferred time</span>
                  <strong>{time || 'Not selected'}</strong>
                </div>

                <div className={styles.reviewLine}>
                  <span>School</span>
                  <strong>{school || 'Not entered'}</strong>
                </div>

                <div className={styles.reviewLine}>
                  <span>Contact</span>
                  <strong>{contact || 'Not entered'}</strong>
                </div>

                <div className={styles.reviewLine}>
                  <span>Email</span>
                  <strong>{email || 'Not entered'}</strong>
                </div>

                {notes && (
                  <div className={styles.reviewLine}>
                    <span>Notes</span>
                    <strong>{notes}</strong>
                  </div>
                )}

                <div className={styles.reviewTotal}>
                  <span>INVOICE TOTAL</span>
                  <strong>
                    ${total.toLocaleString('en-AU')} <small>AUD</small>
                  </strong>
                </div>
              </div>

              <div className={styles.confirmBox}>
                <span className={styles.confirmIcon}>✓</span>

                <h3>Nearly connected.</h3>

                <p>
                  Send your invoice request and your email application
                  will open with your order details ready to send.
                  We'll then arrange your invoice and confirm your
                  preferred date and time.
                </p>

                <button
                  type="button"
                  className={styles.editButton}
                  onClick={() => setStep(3)}
                >
                  EDIT DETAILS
                </button>
              </div>
            </div>
          </section>
        )}

        {/* NAVIGATION */}
        <div className={styles.navigation}>
          <button
            type="button"
            className={styles.backButton}
            onClick={previousStep}
            disabled={step === 0}
          >
            ← BACK
          </button>

          {step < 4 ? (
            <button
              type="button"
              className={styles.nextButton}
              onClick={nextStep}
            >
              NEXT STEP <span>→</span>
            </button>
          ) : (
            <button
              type="button"
              className={styles.nextButton}
              onClick={submitEnquiry}
            >
              REQUEST INVOICE <span>↗</span>
            </button>
          )}
        </div>

        <p className={styles.checkoutFooter}>
          OPERATION RECONNECT · ONE CONVERSATION AT A TIME.
        </p>
      </div>
    </main>
  );
}
