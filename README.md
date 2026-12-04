Healthy Habits — Prenatal Wellness App
‎
‎Offline-first mobile app helping pregnant mothers in Ghana stay active and healthy with safe, guided exercises for every trimester.
‎
‎Built for real mothers, not just a demo.
‎Finalist — Ghana Science and Tech Explorer Prize (GSTEP) 2023
‎
‎Why I Built This
‎
‎Many pregnant mothers in Ghana don't have access to safe exercise guidance, and most health apps need constant data — which is expensive and unreliable in low-connectivity communities.
‎
‎Healthy Habits solves that with offline-first guided routines a mother can do at home, with just a chair for support. No data, no gym, no stress.
‎
‎What It Does
‎
· ‎Safe prenatal exercises for all 3 trimesters, reviewed for low-risk home use
· ‎Guided video demos — all videos stored locally, plays with 0 MB data
· ‎2-min quick routines for busy moms — Stand & Stretch, Bend Backwards, Knee Exercises, Leg Stretching
· ‎Health tips for common issues: back pain, swelling, poor circulation, posture
· ‎Offline-first by design — works fully without internet after first install
· ‎Simple UX — large buttons, clear visuals, designed for low digital literacy
‎
‎The Exercises
‎Exercise	Benefit	Duration
‎Stand & Stretch	Relieves back pain	2 mins
‎Bend Backwards	Improves posture	2 mins
‎Knee Exercises	Reduces swelling	2 mins
‎Leg Stretching	Improves circulation	2 mins
‎All exercises can be done at home with a chair for support.
‎
‎Tech Stack
‎
· ‎React Native + Expo — Cross-platform mobile (Android-first)
· ‎Expo Video (v2) — Local video playback, no streaming
· ‎React Navigation — Stack + tab navigation
· ‎Offline-first architecture — Local assets, no backend dependency for core flow
‎
‎What I Learned Building This
‎
· ‎Designing for offline-first in Ghana — local assets > cloud
· ‎Building for real users, not developers — simple language, big touch targets
· ‎Turning an idea into a working demo under competition pressure — GSTEP finals
‎
‎How to Run
‎
‎1. Clone the repo
‎git clone https://github.com/your-username/healthy-habits.git
‎cd healthy-habits
‎2. Install dependencies
‎npm install
‎npx expo install expo-video
‎3. Start the app
‎npx expo start
‎Then scan the QR code with Expo Go on Android, or press a to open Android Emulator.
‎
‎Project Structure
‎/app
‎  /(tabs)        # Home, Exercises, Tips
‎  /components    # Reusable cards, video player
‎  /assets/videos # Local offline videos
‎  /data          # Exercise data
‎Next Steps
‎
‎Add Twi / Ga language support
‎Add trimester-based personalization
‎Add reminders for daily routines
‎Add midwife-approved content review
‎
‎Team
‎
‎Built by Philemon Osae-Hienno Kodua with the Healthy Habits team for GSTEP 2023.
‎Originally built for the Ghana Science and Tech Explorer Prize Challenge.
‎
‎---
‎Made with care for Ghanaian mothers.
‎