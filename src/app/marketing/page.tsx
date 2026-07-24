import Image from 'next/image';
import Link from 'next/link';
import * as fs from 'fs';
import * as path from 'path';

export default async function MarketingPage() {
  const dataPath = path.join(process.cwd(), 'data', 'marketing.json');
  let projects: any[] = [];
  if (fs.existsSync(dataPath)) {
    projects = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Marketing Campaigns</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          A collection of my recent marketing, editorial, and performance ad projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {projects.map((project) => (
          <Link href={`/marketing/${project.id}`} key={project.id} className="group relative rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-[16/9] block">
            <div className="absolute inset-0 z-10 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
            <div className="absolute inset-0 flex items-center justify-center bg-gray-200 dark:bg-gray-700">
              {project.coverImage ? (
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <span className="text-gray-400">Cover Image Pending</span>
              )}
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-black/80 to-transparent text-white">
              <div className="text-sm font-medium mb-1 opacity-80">{project.year}</div>
              <h2 className="text-2xl font-bold">{project.title}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
