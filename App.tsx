import React, { useState } from 'react';
import { UploadZone } from './components/UploadZone';
import { MemeEditor } from './components/MemeEditor';
import { ImageFile } from './types';

// Convert File to Base64 helper
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove Data URL prefix (e.g., "data:image/jpeg;base64,") to get raw base64
      const base64 = result.split(',')[1]; 
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

const App: React.FC = () => {
  const [activeImage, setActiveImage] = useState<ImageFile | null>(null);

  const handleImageSelect = async (file: File) => {
    try {
      const base64 = await fileToBase64(file);
      const previewUrl = URL.createObjectURL(file);
      
      setActiveImage({
        file,
        previewUrl,
        base64,
        mimeType: file.type
      });
    } catch (error) {
      console.error("Error processing file", error);
    }
  };

  const handleReset = () => {
    setActiveImage(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-brand-500/30">
      
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-brand-600 p-2 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              NanoMeme
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        {!activeImage ? (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-extrabold text-white mb-4">
                Create Viral Memes in Seconds
              </h2>
              <p className="text-slate-400 text-lg">
                Upload a photo, let AI analyze the context to suggest hilarious captions, or remix the image style with natural language.
              </p>
            </div>
            <UploadZone onImageSelected={handleImageSelect} />
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-brand-500/50 transition group">
                <div className="bg-slate-800 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                  <span className="text-2xl">📸</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Smart Analysis</h3>
                <p className="text-slate-400 text-sm">Uses advanced AI to understand your image and generate context-aware jokes.</p>
              </div>
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-brand-500/50 transition group">
                 <div className="bg-slate-800 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                  <span className="text-2xl">🎨</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">AI Remix</h3>
                <p className="text-slate-400 text-sm">Use natural language to edit the image style (e.g., "Make it pixel art") before captioning.</p>
              </div>
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-brand-500/50 transition group">
                 <div className="bg-slate-800 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Instant Viral</h3>
                <p className="text-slate-400 text-sm">Download high-quality memes ready to share on social media immediately.</p>
              </div>
            </div>
          </div>
        ) : (
          <MemeEditor 
            base64Image={activeImage.base64!} 
            mimeType={activeImage.mimeType}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
};

export default App;