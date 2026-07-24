import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import * as fs from 'fs';
import * as path from 'path';

function renderMarkdown(text: string) {
  if (!text) return null;
  const blocks = text.split('\n\n');
  return blocks.map((block, i) => {
    if (block.startsWith('### ')) {
      return <h3 key={i} className="text-2xl font-bold mt-8 mb-4">{block.replace('### ', '')}</h3>;
    } else if (block.startsWith('- ')) {
      const items = block.split('\n').map(item => item.replace('- ', ''));
      return (
        <ul key={i} className="list-disc list-inside space-y-2 mb-6 text-gray-700 dark:text-gray-300">
          {items.map((item, j) => {
            const boldMatch = item.match(/\*\*(.*?)\*\*/);
            if (boldMatch) {
              const parts = item.split(/\*\*(.*?)\*\*/);
              return (
                <li key={j}>
                  {parts.map((part, k) => (k % 2 === 1 ? <strong key={k} className="text-gray-900 dark:text-gray-100">{part}</strong> : part))}
                </li>
              );
            }
            return <li key={j}>{item}</li>;
          })}
        </ul>
      );
    } else {
      const boldMatch = block.match(/\*\*(.*?)\*\*/);
      if (boldMatch) {
        const parts = block.split(/\*\*(.*?)\*\*/);
        return (
          <p key={i} className="text-lg leading-relaxed mb-6 text-gray-700 dark:text-gray-300">
            {parts.map((part, k) => (k % 2 === 1 ? <strong key={k} className="text-gray-900 dark:text-gray-100">{part}</strong> : part))}
          </p>
        );
      }
      return <p key={i} className="text-lg leading-relaxed mb-6 text-gray-700 dark:text-gray-300">{block}</p>;
    }
  });
}

export default async function ProjectPage({ params }: { params: { project: string } }) {
  const dataPath = path.join(process.cwd(), 'data', 'marketing.json');
  if (!fs.existsSync(dataPath)) return notFound();
  
  const projects = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  const project = projects.find((p: any) => p.id === params.project);

  if (!project) return notFound();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative w-full h-[60vh] md:h-[80vh] bg-gray-100 dark:bg-gray-800">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            Cover Image Pending
          </div>
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">{project.title}</h1>
            {project.description && (
              <p className="text-lg md:text-2xl opacity-90 max-w-2xl mx-auto">{project.description}</p>
            )}
            <div className="mt-8 inline-flex items-center gap-4 text-sm font-medium tracking-widest uppercase">
              <span>{project.category}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
              <span>{project.year}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Section */}
      {project.caseStudy && (
        <div className="container mx-auto px-4 py-16 max-w-3xl">
          {renderMarkdown(project.caseStudy)}
        </div>
      )}

      {/* Gallery Section */}
      <div className="container mx-auto px-4 pb-24 pt-8">
        {project.gallery && project.gallery.length > 0 ? (
          <div className="flex flex-col gap-12 max-w-6xl mx-auto">
            {project.gallery.map((img: string, idx: number) => {
              const src = img.startsWith('file:///') ? `/images/projects/marketing-asset.png` : img;
              
              return (
                <div key={idx} className="relative w-full aspect-[16/9] md:aspect-auto md:min-h-[600px] rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src={src}
                    alt={`${project.title} gallery image ${idx + 1}`}
                    fill
                    className="object-contain bg-gray-50 dark:bg-gray-900"
                  />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-12 border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl max-w-2xl mx-auto">
            <p className="mb-2 font-medium">Gallery empty</p>
            <p className="text-sm">Please upload more screenshots for this project.</p>
          </div>
        )}
      </div>
      
      <div className="border-t border-gray-200 dark:border-gray-800 text-center py-12">
        <Link href="/marketing" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-blue-500 transition-colors">
          &larr; Back to all Marketing projects
        </Link>
      </div>
    </div>
  );
}
