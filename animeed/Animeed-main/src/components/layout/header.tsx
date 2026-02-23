'use client';

export default function Header() {
  return (
    <header className="w-full bg-purple-600 text-white py-4 shadow-md">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">AnimEd</h1>
        <span className="text-sm opacity-90">
          AI Story → Voice → Video
        </span>
      </div>
    </header>
  );
}

