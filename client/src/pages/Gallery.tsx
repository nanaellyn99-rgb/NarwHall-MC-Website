import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { PageBackground } from '@/components/PageBackground';
import { Images } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export default function Gallery() {
  const { data: gallery, isLoading } = trpc.gallery.list.useQuery();
  const { data: categories, isLoading: categoriesLoading } = trpc.gallery.listCategories.useQuery();
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  // Filter gallery items berdasarkan kategori yang dipilih
  const filteredGallery = selectedCategoryId
    ? gallery?.filter((item) => item.categoryId === selectedCategoryId)
    : gallery;

  return (
    <div className="relative min-h-screen bg-slate-900">
      <PageBackground />
      <div className="relative z-10">
        <Navbar />

        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 mb-4">
              <Images className="h-7 w-7 text-cyan-300" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-300">
              Galeri Member
            </h1>
            <p className="text-cyan-200 text-lg">
              Lihat momen seru dari para member Narwhall MC
            </p>
          </div>

        {/* Filter Kategori */}
        {!categoriesLoading && categories && categories.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-3 justify-center">
            <Button
              onClick={() => setSelectedCategoryId(null)}
              variant={selectedCategoryId === null ? 'default' : 'outline'}
              className={`rounded-full transition-all ${
                selectedCategoryId === null
                  ? 'bg-cyan-500 text-slate-900 hover:bg-cyan-400'
                  : 'border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/10'
              }`}
            >
              Semua
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategoryId(category.id)}
                variant={selectedCategoryId === category.id ? 'default' : 'outline'}
                className={`rounded-full transition-all ${
                  selectedCategoryId === category.id
                    ? 'bg-cyan-500 text-slate-900 hover:bg-cyan-400'
                    : 'border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/10'
                }`}
              >
                {category.icon && <span className="mr-2">{category.icon}</span>}
                {category.name}
              </Button>
            ))}
          </div>
        )}

        {isLoading ? (
          <div className="grid md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden">
                <Skeleton className="w-full h-full" />
              </div>
            ))}
          </div>
        ) : filteredGallery && filteredGallery.length > 0 ? (
          <>
            <div className="grid md:grid-cols-4 gap-4">
              {filteredGallery.map((item) => (
                <div
                  key={item.id}
                  className="aspect-square rounded-2xl overflow-hidden cursor-pointer group relative border border-cyan-500/20 hover:border-cyan-500/50 transition-colors"
                  onClick={() => setSelectedImage(item)}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.memberName || 'Gallery'}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col items-end justify-end p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.memberName && (
                      <p className="text-white font-semibold text-sm">{item.memberName}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Image Modal */}
            <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
              <DialogContent className="max-w-2xl bg-blue-900/90 border-cyan-500/30">
                <DialogHeader>
                  <DialogTitle className="text-cyan-300">
                    {selectedImage?.memberName || 'Galeri'}
                  </DialogTitle>
                </DialogHeader>
                <div className="w-full">
                  <img
                    src={selectedImage?.imageUrl}
                    alt={selectedImage?.memberName}
                    className="w-full rounded-2xl"
                  />
                  {selectedImage?.description && (
                    <p className="mt-4 text-cyan-200">{selectedImage.description}</p>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </>
        ) : (
          <div className="text-center py-16 bg-blue-900/30 border border-cyan-500/20 rounded-3xl backdrop-blur-sm">
              <p className="text-cyan-200 text-lg">
                {selectedCategoryId ? 'Belum ada foto di kategori ini' : 'Belum ada foto di galeri'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
