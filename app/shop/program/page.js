
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONTACT_EMAIL = "operationreconnecthp@gmail.com";

export default function ProgramPage() {
  const [salesOpen, setSalesOpen] = useState(false);
  const [school, setSchool] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [classes, setClasses] = useState("1");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const launchDate = new Date(2027, 0, 5);
    setSalesOpen(new Date() >= launchDate);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    const subject = salesOpen
      ? "Operation Reconnect Program - Invoice Request"
      : "Operation Reconnect Program - Expression of Interest";

    const body = `
School / Organisation: ${school}
Contact Person: ${contact}
Email: ${email}
Number of Classes: ${classes}
Price per Class: $249 AUD

Additional Information:
${message}

${salesOpen
  ? "I would like to request an invoice for the program."
  : "I am registering my interest in the program ahead of its launch."}
`;

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f8f9fc",
      color: "#172033",
      padding: "45px 20px 90px",
    },
    container: {
      maxWidth: "1000px",
      margin: "0 auto",
    },
    back: {
      color: "#64748b",
      textDecoration: "none",
      fontSize: "14px",
      fontWeight: 600,
    },
    hero: {
      background: "#172b4d",
      color: "white",
      borderRadius: "24px",
      padding: "55px 35px",
      marginTop: "25px",
      textAlign: "center",
    },
    eyebrow: {
      textTransform: "uppercase",
      letterSpacing: "2px",
      fontSize: "12px",
      fontWeight: 800,
      color: "#9ec5ff",
    },
    heading: {
      fontSize: "clamp(36px, 6vw, 58px)",
      lineHeight: 1.1,
      fontWeight: 850,
      margin: "18px 0",
    },
    subtitle: {
      maxWidth: "650px",
      margin: "0 auto",
      fontSize: "17px",
      lineHeight: 1.7,
      color: "#dbe6f5",
    },
    section: {
      background: "white",
      borderRadius: "20px",
      padding: "30px",
      marginTop: "24px",
      boxShadow: "0 5px 25px rgba(20,35,60,0.05)",
    },
    sectionTitle: {
      fontSize: "25px",
      fontWeight: 800,
      marginTop: 0,
      marginBottom: "12px",
    },
    muted: {
      color: "#64748b",
      lineHeight: 1.7,
    },
    price: {
      fontSize: "48px",
      fontWeight: 850,
      letterSpacing: "-2px",
      margin: "12px 0 0",
    },
    label: {
      display: "block",
      fontWeight: 700,
      fontSize: "14px",
      marginBottom: "7px",
    },
    input: {
      width: "100%",
      boxSizing: "border-box",
      padding: "13px 14px",
      border: "1px solid #dce2eb",
      borderRadius: "10px",
      fontSize: "15px",
      background: "white",
      color: "#172033",
      outlineColor: "#315b9b",
    },
    field: {
      marginBottom: "18px",
    },
    button: {
      width: "100%",
      border: "none",
      borderRadius: "12px",
      padding: "17px",
      background: "#2463c5",
      color: "white",
      fontWeight: 800,
      fontSize: "16px",
      cursor: "pointer",
      marginTop: "8px",
    },
    note: {
      fontSize: "13px",
      color: "#64748b",
      lineHeight: 1.6,
      marginTop: "14px",
    },
  };

  return (
    <main style={styles.page}>
      <div style={styles.container}>
        <Link href="/shop" style={styles.back}>
          ← Back to the shop
        </Link>

        <section style={styles.hero}>
          <div style={styles.eyebrow}>
            Operation Reconnect · School Programs
          </div>

          <h1 style={styles.heading}>
            Stronger connections.
            <br />
            One classroom at a time.
          </h1>

          <p style={styles.subtitle}>
            A structured 10-week school program designed to help
            students develop social confidence, communication skills,
            friendship and a stronger sense of community.
          </p>

          <div style={{
            display: "inline-block",
            marginTop: "25px",
            padding: "10px 17px",
            borderRadius: "30px",
            background: "rgba(255,255,255,0.13)",
            color: "white",
            fontSize: "13px",
            fontWeight: 800,
          }}>
            10-WEEK PROGRAM
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>About the program</h2>

          <p style={styles.muted}>
            The Operation Reconnect school program gives students
            opportunities to develop the skills that help them build
            meaningful relationships and contribute to their school
            communities.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "12px",
            marginTop: "24px",
          }}>
            {[
              "Social confidence",
              "Communication",
              "Friendship",
              "Teamwork",
              "Community",
              "Healthy technology habits",
            ].map((item) => (
              <div key={item} style={{
                background: "#f1f5fb",
                padding: "16px",
                borderRadius: "12px",
                fontWeight: 700,
                fontSize: "14px",
              }}>
                {item}
              </div>
            ))}
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>What's included?</h2>

          <p style={styles.muted}>
            The program is delivered across 10 weeks and includes
            structured lesson plans, supporting videos and
            presentation slides.
          </p>

          <p style={styles.muted}>
            Each week focuses on helping students put connection
            and communication skills into practice.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Program pricing</h2>

          <p style={styles.muted}>Price per class</p>

          <div style={styles.price}>$249</div>

          <p style={styles.muted}>
            AUD · Per class for the 10-week program.
          </p>

          <p style={styles.note}>
            Schools can request an invoice by email. The number of
            classes requested will be confirmed when the order is
            finalised.
          </p>
        </section>

        <section style={styles.section}>
          <div style={{
            display: "inline-block",
            padding: "7px 12px",
            borderRadius: "30px",
            background: salesOpen ? "#dcfce7" : "#fff2d8",
            color: salesOpen ? "#166534" : "#925b00",
            fontSize: "12px",
            fontWeight: 800,
            marginBottom: "15px",
          }}>
            {salesOpen ? "PROGRAM SALES OPEN" : "EXPRESSIONS OF INTEREST OPEN"}
          </div>

          <h2 style={styles.sectionTitle}>
            {salesOpen
              ? "Ready to get started?"
              : "Be one of the first schools to get involved."}
          </h2>

          <p style={styles.muted}>
            {salesOpen
              ? "Submit your details to request an invoice for the Operation Reconnect 10-week school program."
              : "The program officially opens for purchases on 5 January 2027. Register your interest now and we'll receive your details by email."}
          </p>

          <form onSubmit={handleSubmit}>
            <div style={styles.field}>
              <label style={styles.label} htmlFor="school">
                School / Organisation *
              </label>
              <input
                id="school"
                style={styles.input}
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                placeholder="Enter school name"
                required
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label} htmlFor="contact">
                Your name *
              </label>
              <input
                id="contact"
                style={styles.input}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label} htmlFor="email">
                Email address *
              </label>
              <input
                id="email"
                type="email"
                style={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@school.edu.au"
                required
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label} htmlFor="classes">
                Number of classes *
              </label>
              <input
                id="classes"
                type="number"
                min="1"
                max="100"
                style={styles.input}
                value={classes}
                onChange={(e) => setClasses(e.target.value)}
                required
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label} htmlFor="message">
                Anything else you'd like us to know?
              </label>
              <textarea
                id="message"
                style={{
                  ...styles.input,
                  minHeight: "110px",
                  resize: "vertical",
                }}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Optional additional information..."
              />
            </div>

            <button type="submit" style={styles.button}>
              {salesOpen
                ? "REQUEST AN INVOICE →"
                : "REGISTER YOUR INTEREST →"}
            </button>

            <p style={styles.note}>
              {salesOpen
                ? "This opens a pre-filled email for you to send. Your order is not confirmed until arrangements are agreed with Operation Reconnect."
                : "Registering your interest is free and does not commit your school to purchasing the program. This opens a pre-filled email for you to send."}
            </p>
          </form>
        </section>

        <p style={{
          textAlign: "center",
          color: "#94a3b8",
          fontSize: "13px",
          marginTop: "35px",
        }}>
          Operation Reconnect · One conversation at a time.
        </p>
      </div>
    </main>
  );
}
