'use client';

import { useState } from 'react';

export default function ScriptGenerationForm() {
  const [text, setText] = useState('');

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Create Your Story</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your story or question here..."
        className="w-full h-32 border rounded p-2 mb-4"
      />

      <button
        className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        onClick={() => alert('Backend will be connected next')}
      >
        Generate
      </button>
    </div>
  );
}

