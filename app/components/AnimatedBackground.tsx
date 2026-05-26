/* ─────────────────────────────────────────────────
   AnimatedBackground — fixed full-screen layer
   with floating colour blobs + noise texture
───────────────────────────────────────────────── */

export default function AnimatedBackground() {
  return (
    <>
      {/* Base canvas with radial gradients */}
      <div
        className="fixed inset-0 z-0 overflow-hidden"
        style={{
          background: `transparent`,
        }}
        aria-hidden="true"
      >
        {/* Blob 1 — violet (very light) */}
        <div
          className="blob-1 absolute rounded-full opacity-[0.15] blur-[80px] will-change-transform"
          style={{
            width: 600, height: 600,
            background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)',
            top: '-15%', left: '-10%',
          }}
        />
        {/* Blob 2 — blue (very light) */}
        <div
          className="blob-2 absolute rounded-full opacity-[0.15] blur-[80px] will-change-transform"
          style={{
            width: 500, height: 500,
            background: 'radial-gradient(circle, #2563eb 0%, transparent 70%)',
            top: '40%', right: '-10%',
          }}
        />
        {/* Blob 3 — purple (very light) */}
        <div
          className="blob-3 absolute rounded-full opacity-[0.15] blur-[80px] will-change-transform"
          style={{
            width: 450, height: 450,
            background: 'radial-gradient(circle, #7e22ce 0%, transparent 70%)',
            bottom: '-10%', left: '30%',
          }}
        />
        {/* Blob 4 — cyan (very light) */}
        <div
          className="blob-4 absolute rounded-full opacity-[0.1] blur-[80px] will-change-transform"
          style={{
            width: 350, height: 350,
            background: 'radial-gradient(circle, #0e7490 0%, transparent 70%)',
            top: '20%', left: '50%',
          }}
        />
      </div>

      {/* Noise texture overlay */}
      <div
        className="bg-noise fixed inset-0 z-[1] pointer-events-none opacity-[0.03]"
        aria-hidden="true"
      />
    </>
  );
}
