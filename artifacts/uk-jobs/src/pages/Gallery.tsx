import { useState } from "react";
import { Link } from "wouter";
import { useListMedia, getListMediaQueryKey } from "@workspace/api-client-react";
import { Play, Image as ImageIcon, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function Gallery() {
  const { data: media, isLoading } = useListMedia({
    query: { queryKey: getListMediaQueryKey() },
  });

  const [lightbox, setLightbox] = useState<number | null>(null);

  const photos = media?.filter((m) => m.media_type === "photo") ?? [];
  const videos = media?.filter((m) => m.media_type === "video") ?? [];
  const all = media ?? [];

  const currentItem = lightbox !== null ? all.find((m) => m.id === lightbox) : null;
  const currentIndex = lightbox !== null ? all.findIndex((m) => m.id === lightbox) : -1;

  function openLightbox(id: number) {
    setLightbox(id);
  }
  function closeLightbox() {
    setLightbox(null);
  }
  function prevItem() {
    if (currentIndex > 0) setLightbox(all[currentIndex - 1].id);
  }
  function nextItem() {
    if (currentIndex < all.length - 1) setLightbox(all[currentIndex + 1].id);
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-16 mb-12">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-3xl">
          <Badge className="mb-4 bg-white/15 text-white border-white/20 hover:bg-white/20">Our Company</Badge>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Gallery</h1>
          <p className="text-lg text-primary-foreground/80 leading-relaxed font-light">
            A glimpse into our team, our work, and the people we serve. Get to know UK Agency Recruitment beyond the job board.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square bg-gray-200 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : all.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <ImageIcon className="w-10 h-10 text-primary/40" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-primary mb-3">No media yet</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Photos and videos will appear here once they have been uploaded.
            </p>
          </div>
        ) : (
          <>
            {/* Photos section */}
            {photos.length > 0 && (
              <section className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <ImageIcon className="w-5 h-5 text-primary" />
                  <h2 className="font-serif text-2xl font-bold text-primary">Photos</h2>
                  <span className="text-sm text-muted-foreground">({photos.length})</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {photos.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => openLightbox(item.id)}
                      className="group relative aspect-square rounded-xl overflow-hidden bg-gray-200 shadow-sm hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                      <img
                        src={`/api/storage${item.object_path}`}
                        alt={item.title || "Gallery photo"}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {item.title && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <p className="text-white text-sm font-medium truncate">{item.title}</p>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Videos section */}
            {videos.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <Play className="w-5 h-5 text-primary" />
                  <h2 className="font-serif text-2xl font-bold text-primary">Videos</h2>
                  <span className="text-sm text-muted-foreground">({videos.length})</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {videos.map((item) => (
                    <Card key={item.id} className="border-none shadow-md overflow-hidden group">
                      <div className="relative aspect-video bg-gray-900">
                        <video
                          src={`/api/storage${item.object_path}`}
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                          preload="metadata"
                          controls
                        />
                      </div>
                      {(item.title || item.description) && (
                        <CardContent className="p-4">
                          {item.title && (
                            <h3 className="font-serif font-bold text-primary mb-1">{item.title}</h3>
                          )}
                          {item.description && (
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          )}
                        </CardContent>
                      )}
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      {/* Lightbox */}
      {currentItem && currentItem.media_type === "photo" && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            onClick={closeLightbox}
          >
            <X className="w-6 h-6" />
          </button>

          {currentIndex > 0 && (
            <button
              className="absolute left-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              onClick={(e) => { e.stopPropagation(); prevItem(); }}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
          )}

          {currentIndex < all.length - 1 && (
            <button
              className="absolute right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              onClick={(e) => { e.stopPropagation(); nextItem(); }}
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          )}

          <div className="max-w-5xl max-h-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={`/api/storage${currentItem.object_path}`}
              alt={currentItem.title || "Gallery photo"}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
            {currentItem.title && (
              <p className="text-white text-center mt-4 font-medium">{currentItem.title}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
