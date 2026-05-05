import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useWindowSize } from "react-use";
import Confetti from "react-confetti";
import "../styles/invitation.css";
import stars from "../assets/hero.png";

const InvitationCard = () => {
  const [showConfetti, setShowConfetti] = useState(true);
  const { width, height } = useWindowSize();

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container">
      
      {/* 🎊 Confetti */}
      {showConfetti && (
        <Confetti width={width} height={height} />
      )}

      {/* 🎂 Title */}
      <motion.h1
        className="birthday-title"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        🎉 Happy Birthday 🎉
      </motion.h1>

      {/* 🌌 Stars */}
      <div
        className="stars"
        style={{ backgroundImage: `url(${stars})` }}
      ></div>

      {/* 💌 Card */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
      >
        <div className="header">
          <p className="tag">A Royal Invitation</p>
          <h1 className="title">AY's Birthday Bash</h1>
          <p className="subtitle">
            You are cordially invited to celebrate AY's special day!
          </p>
        </div>

        <div className="divider"></div>

        <div className="details">
          <div className="row">
            <span>👑 Host</span>
            <span>Mr and Mrs Ogunbeku</span>
          </div>
          <div className="row">
            <span>📅 Date</span>
            <span>December 26, 2026</span>
          </div>
          <div className="row">
            <span>⏰ Time</span>
            <span>4:00 PM</span>
          </div>
          <div className="row">
            <span>📍 Location</span>
            <span>The Civic Center, Idi-Ape.</span>
          </div>
        </div>

        {/* 💥 RSVP */}
        <motion.button
          className="rsvp"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowConfetti(true)}
        >
          RSVP
          <div className="glow"></div>
        </motion.button>
      </motion.div>
    </div>
  );
};

export default InvitationCard;