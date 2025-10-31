import React from 'react';
import Spline from '@splinetool/react-spline';
import { User, Flame } from 'lucide-react';

const HeroSection = ({ userName = 'Friend', streak = 5, onProfile }) => {
  return (
    <section className="relative w-full h-[280px] overflow-hidden rounded-2xl bg-white">
      <div className="absolute inset-0">
        <Spline
          scene="https://prod.spline.design/kow0cKDK6Tap7xO9/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/80 via-white/50 to-white/90" />
      <div className="relative z-10 flex h-full items-start justify-between p-5">
        <div>
          <p className="text-sm text-gray-500">Good Morning</p>
          <h1 className="mt-1 text-2xl font-semibold text-gray-900">{userName}, welcome back</h1>
          <p className="mt-1 max-w-[22rem] text-sm text-gray-600">
            Re:Mind — your calm companion for memory, routines, and focus.
          </p>
        </div>
        <button
          type="button"
          onClick={onProfile}
          className="mt-1 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-sm font-medium text-gray-700 shadow backdrop-blur hover:bg-white"
        >
          <User className="h-4 w-4" />
          Profile
        </button>
      </div>
      <div className="absolute bottom-4 left-5 flex items-center gap-2 rounded-full bg-[#B57EDC] px-3 py-1.5 text-white shadow">
        <Flame className="h-4 w-4" />
        <span className="text-sm">Streak {streak} days</span>
      </div>
    </section>
  );
};

export default HeroSection;
