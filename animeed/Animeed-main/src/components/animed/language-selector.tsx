'use client';

export default function LanguageSelector() {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Language</h3>
      <select className="border p-2 rounded w-full">
        <option>English</option>
        <option>Telugu</option>
        <option>Hindi</option>
        <option>Tamil</option>
      </select>
    </div>
  );
}

