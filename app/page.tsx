/* ─────────────────────────────────────────────────
   Root page — mounts animated background + layout
───────────────────────────────────────────────── */
import AnimatedBackground from '@/app/components/AnimatedBackground';
import ChatLayout from '@/app/components/ChatLayout';

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <ChatLayout />
    </>
  );
}
