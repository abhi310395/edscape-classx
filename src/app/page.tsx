'use client';
import { motion } from 'framer-motion';
import { Play, Users, Award, Clock, BookOpen, MessageCircle, Mail, Instagram } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [showForm, setShowForm] = useState(false);

  const handleWhatsApp = () => {
    window.open('https://wa.me/918604003681?text=Hi%20Edscape%20Academy%2C%20I%20want%20to%20book%20a%20demo%20class', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center px-4">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <motion.div className="relative z-20 max-w-5xl mx-auto space-y-8" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}>
          <motion.img src="/logo-edscape.png" alt="Edscape" className="w-52 md:w-72 mx-auto drop-shadow-2xl" initial={{ scale: 0.8 }} animate={{ scale: 1 }} />
          <motion.h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent" initial={{ opacity: 0, y: 30 }} animate={{
