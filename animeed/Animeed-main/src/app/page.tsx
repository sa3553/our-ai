import Header from '@/components/layout/header';
import ScriptGenerationForm from '@/components/animed/script-generation-form';
import CharacterGallery from '@/components/animed/character-gallery';
import LanguageSelector from '@/components/animed/language-selector';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-100">
      <Header />

      <section className="max-w-5xl mx-auto mt-8 space-y-8 px-4">
        <LanguageSelector />
        <CharacterGallery />
        <ScriptGenerationForm />
      </section>
    </main>
  );
}

