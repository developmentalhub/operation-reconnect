
'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function ShopPage() {
  const [formType, setFormType] = useState('');
  const [decision, setDecision] = useState('yes');
  const [school, setSchool] = useState('');
  const [teacher, setTeacher] = useState('');
  const [email, setEmail] = useState('');
  const [classes, setClasses] = useState('1');

  function handleSubmit(event) {
    event.preventDefault();

    const isTrial = formType === 'trial';

    const subject = isTrial
      ? 'Operation Reconnect - Free Trial Request'
      : 'Operation Reconnect - Trial Completion';

    const body = isTrial
      ? `FREE FIRST-WEEK TRIAL REQUEST

School: ${school}
Contact person: ${teacher}
Email: ${email}
Number of classes: ${classes}

Please contact us to arrange the free first week.`
      : `TRIAL COMPLETION RESPONSE

School: ${school}
Contact person: ${teacher}
Email: ${email}

Decision: ${
          decision === 'yes'
            ? 'We would like to continue with the full program.'
            : decision === 'no'
              ? 'We do not wish to continue.'
              : 'We would like to discuss the program first.'
        }`;

    const mailto =
      `mailto:operationreconnecthp@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  function openForm(type) {
    setFormType(type);
    setDecision('yes');

    setTimeout(() => {
      document.getElementById('school-form')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 100);
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>OPERATION RECONNECT</p>
        <h1>The Shop.</h1>
        <p className={styles.intro}>
          Resources, experiences and programs designed to
          help people build stronger connections.
        </p>
      </section>

      <section className={styles.products}>
        {/* PRODUCT ONE */}
        <article className={styles.product}>
          <div className={styles.productTop}>
            <span className={styles.available}>AVAILABLE NOW</span>
            <span className={styles.productNumber}>01</span>
          </div>

          <div className={styles.productContent}>
            <p className={styles.category}>
              CONVERSATION · CONNECTION · COMMUNITY
            </p>

            <h2>CONNECTED.</h2>

            <p className={styles.description}>
              50 challenges. 50 opportunities to connect.
              A card game designed to get people talking,
              connecting and building stronger relationships.
            </p>

            <ul>
              <li>50 challenge cards</li>
              <li>Three challenge categories</li>
              <li>45-minute workshop or webinar</li>
            </ul>

            <div className={styles.price}>$150</div>

            <p className={styles.priceNote}>
              One complete school bundle
            </p>

            <Link
              href="/shop/connected"
              className={styles.primaryButton}
            >
              EXPLORE CONNECTED.
            </Link>
          </div>
        </article>

        {/* PRODUCT TWO */}
        <article className={`${styles.product} ${styles.program}`}>
          <div className={styles.productTop}>
            <span className={styles.comingSoon}>COMING SOON</span>
            <span className={styles.productNumber}>02</span>
          </div>

          <div className={styles.productContent}>
            <p className={styles.category}>
              SCHOOL PROGRAM · 10 WEEKS
            </p>

            <h2>THE SCHOOL PROGRAM.</h2>

            <p className={styles.description}>
              A 10-week program helping students develop
              communication skills, confidence and stronger
              connections with the people around them.
            </p>

            <ul>
              <li>10 weeks of structured learning</li>
              <li>Videos, activities and teacher resources</li>
              <li>First week free to try</li>
            </ul>

            <div className={styles.price}>$249</div>

            <p className={styles.priceNote}>
              Per class for the full program if you continue
            </p>

            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => openForm('trial')}
            >
              REQUEST FREE TRIAL
            </button>

            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => openForm('complete')}
            >
              TRIAL COMPLETED?
            </button>
          </div>
        </article>
      </section>

      {/* SCHOOL PROGRAM FORM */}
      {formType && (
        <section className={styles.formSection} id="school-form">
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => setFormType('')}
          >
            ✕ Close
          </button>

          {formType === 'trial' ? (
            <>
              <p className={styles.eyebrow}>FREE FIRST-WEEK TRIAL</p>
              <h2>Let's get your school started.</h2>
              <p className={styles.formIntro}>
                Complete the details below and we'll get in
                touch to arrange your free first week.
                One free trial is available per school.
              </p>
            </>
          ) : (
            <>
              <p className={styles.eyebrow}>TRIAL COMPLETION</p>
              <h2>How did your trial go?</h2>
              <p className={styles.formIntro}>
                Let us know whether your school would like
                to continue with the full program.
              </p>
            </>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            <label>
              School name
              <input
                required
                value={school}
                onChange={(event) => setSchool(event.target.value)}
                placeholder="Your school's name"
              />
            </label>

            <label>
              Your name
              <input
                required
                value={teacher}
                onChange={(event) => setTeacher(event.target.value)}
                placeholder="Teacher or contact person's name"
              />
            </label>

            <label>
              Email address
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your school email"
              />
            </label>

            {formType === 'trial' ? (
              <label>
                Number of classes interested
                <input
                  required
                  type="number"
                  min="1"
                  value={classes}
                  onChange={(event) => setClasses(event.target.value)}
                />
              </label>
            ) : (
              <fieldset>
                <legend>Would you like to continue?</legend>

                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="decision"
                    checked={decision === 'yes'}
                    onChange={() => setDecision('yes')}
                  />
                  Yes, we'd like to continue.
                </label>

                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="decision"
                    checked={decision === 'no'}
                    onChange={() => setDecision('no')}
                  />
                  No, thank you.
                </label>

                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="decision"
                    checked={decision === 'questions'}
                    onChange={() => setDecision('questions')}
                  />
                  We'd like to discuss it first.
                </label>
              </fieldset>
            )}

            <button
              type="submit"
              className={styles.primaryButton}
            >
              {formType === 'trial'
                ? 'SEND TRIAL REQUEST'
                : 'SEND MY RESPONSE'}
            </button>

            <p className={styles.formNote}>
              Your email application will open with your
              details filled in. You'll need to press send.
            </p>
          </form>
        </section>
      )}

      <section className={styles.bottom}>
        <h2>Better connections start somewhere.</h2>
        <p>One conversation at a time.</p>
      </section>
    </main>
  );
}
