import { Metadata } from 'next';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Design Viral Thumbnails in Seconds',
  description: 'No Photoshop. Just AI. Generate YouTube thumbnails, Instagram creatives, and more.',
  keywords: 'AI thumbnails, content creation, YouTube, TikTok',
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="hero text-center py-20"
      >
        <h1 className="text-5xl font-bold mb-4">Design Viral Thumbnails in Seconds.</h1>
        <p className="text-xl mb-8">No Photoshop. Just AI.</p>
        <Link href="/dashboard" className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition">
          Start Free
        </Link>
      </motion.section>
      <section className="samples grid grid-cols-1 md:grid-cols-3 gap-4 p-10">
        {/* Lazy-loaded sample images */}
        <Image src="/sample1.jpg" alt="Sample thumbnail" width={300} height={200} className="rounded" />
        {/* More samples */}
      </section>
    </div>
  );
}