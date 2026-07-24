import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-[90vh] flex flex-col justify-center">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
          Hi, I'm Mitu Das!
        </h1>
        <p className="text-xl md:text-3xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12">
          I am a communication designer with 3 years of experience. Welcome to my portfolio.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* UI/UX Card */}
          <Link href="/work" className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-gray-100 dark:bg-gray-800 transition-all hover:-translate-y-2 hover:shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <Image src="/images/projects/uiux-collage.png" alt="UI/UX Projects" fill className="object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute bottom-0 left-0 p-8 z-20 text-left">
              <h2 className="text-3xl font-bold text-white mb-2">UI / UX</h2>
              <p className="text-white/80">Explore interface and experience design case studies.</p>
            </div>
          </Link>
          
          {/* Branding Card */}
          <Link href="/branding" className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-gray-100 dark:bg-gray-800 transition-all hover:-translate-y-2 hover:shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <Image src="/images/projects/branding-asset.png" alt="Branding Projects" fill className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute bottom-0 left-0 p-8 z-20 text-left">
              <h2 className="text-3xl font-bold text-white mb-2">Branding</h2>
              <p className="text-white/80">Identity, packaging, and brand strategy.</p>
            </div>
          </Link>

          {/* Marketing Card */}
          <Link href="/marketing" className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-gray-100 dark:bg-gray-800 transition-all hover:-translate-y-2 hover:shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <Image src="/images/projects/marketing-asset.png" alt="Marketing Projects" fill className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute bottom-0 left-0 p-8 z-20 text-left">
              <h2 className="text-3xl font-bold text-white mb-2">Marketing</h2>
              <p className="text-white/80">Editorial, brochures, and performance ads.</p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
