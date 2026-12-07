import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

interface ProjectDetailProps {
  project: {
    id: string;
    title: string;
    code: string;
    category: string;
    image: string;
    images?: string[];
    videos?: string[];
  };
  onClose: () => void;
}

const isVideo = (path: string) => /\.(mp4|webm|ogg|mov)$/i.test(path);

const ProjectDetail = ({ project, onClose }: ProjectDetailProps) => {
  const cleanImages = (project.images ?? []).filter((img) => img.trim() !== "");
  const cleanVideos = (project.videos ?? []).filter((vid) => vid.trim() !== "");
  const hasGallery = cleanImages.length > 0 || cleanVideos.length > 0;

  // Avoid showing the cover image twice if it's already included in project.images
  const showCoverSeparately =
    !isVideo(project.image) && !cleanImages.includes(project.image);

  // Lazy loading for gallery images
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            const src = img.dataset.src;
            if (src) {
              img.src = src;
              setLoadedImages((prev) => new Set(prev).add(src));
              observerRef.current?.unobserve(img);
            }
          }
        });
      },
      { rootMargin: "100px" }
    );
    return () => observerRef.current?.disconnect();
  }, []);

  // Preload first video poster
  useEffect(() => {
    if (cleanVideos.length > 0 && cleanImages.length > 0) {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = cleanImages[0];
      document.head.appendChild(link);
    }
  }, [cleanImages, cleanVideos]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-background/90 backdrop-blur-sm z-50 flex flex-col"
    >
      {/* Header */}
      <div className="flex justify-between items-center p-4 md:p-8 border-b">
        <div>
          <h2 className="text-2xl font-bold">{project.title}</h2>
          <p className="text-muted-foreground">
            {project.category} — {project.code}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-muted transition-colors"
          aria-label="Close"
        >
          <X size={24} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        {hasGallery ? (
          <div className="space-y-4 md:space-y-8">
            {/* Main thumbnail — only if not already in project.images */}
            {showCoverSeparately && (
              <img
                src={project.image}
                alt={project.title}
                className="w-full rounded-xl"
                loading="eager"
                fetchPriority="high"
                width={1200}
                height={900}
              />
            )}

            {/* Videos */}
            {cleanVideos.map((vid, i) => (
              <video
                key={vid}
                src={vid}
                controls
                playsInline
                preload="metadata"
                className="w-full rounded-xl"
                poster={cleanImages[0] || project.image}
                width={1200}
                height={900}
              />
            ))}

            {/* Gallery images */}
            {cleanImages.map((img, i) => (
              <img
                key={img}
                src={i < 2 ? img : undefined}
                data-src={i < 2 ? undefined : img}
                alt={`${project.title} ${i + 1}`}
                className="w-full rounded-xl"
                loading={i < 2 ? "eager" : "lazy"}
                width={1200}
                height={900}
                ref={(el) => {
                  if (el && i >= 2 && observerRef.current) {
                    observerRef.current.observe(el);
                  }
                }}
              />
            ))}
          </div>
        ) : project.videos?.[0] ? (
          <video
            src={project.videos[0]}
            controls
            playsInline
            preload="metadata"
            className="w-full h-auto max-h-[80vh] rounded-xl"
            poster={project.image}
            width={1200}
            height={900}
          />
        ) : (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-auto max-h-[80vh] rounded-xl"
            loading="eager"
            fetchPriority="high"
            width={1200}
            height={900}
          />
        )}
      </div>
    </motion.div>
  );
};

export default ProjectDetail;