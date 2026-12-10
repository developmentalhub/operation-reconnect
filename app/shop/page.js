
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function ShopPage() {
  const [salesOpen, setSalesOpen] = useState(false);

  useEffect(() => {
    setSalesOpen(new Date() >= new Date(2027, 0, 5));
  }, []);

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
            <span className={styles.comingSoon}>
              {salesOpen ? 'AVAILABLE NOW' : 'COMING 5 JANUARY'}
            </span>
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
              <li>Practical connection-building activities</li>
            </ul>

            <div className={styles.price}>$249</div>

            <p className={styles.priceNote}>
              Per class for the full 10-week program
            </p>

            <Link
              href="/shop/program"
              className={styles.primaryButton}
            >
              {salesOpen
                ? 'EXPLORE & REQUEST AN INVOICE'
                : 'REGISTER YOUR INTEREST'}
            </Link>

            <p className={styles.priceNote}>
              {salesOpen
                ? 'Purchases are now open. Request an invoice through the program page.'
                : 'Expressions of interest are open now. Sales begin 5 January 2027.'}
            </p>
          </div>
        </article>
      </section>

      <section className={styles.bottom}>
        <h2>Better connections start somewhere.</h2>
        <p>One conversation at a time.</p>
      </section>
    </main>
  );
}
