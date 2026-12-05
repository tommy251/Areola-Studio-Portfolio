import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useEffect, useRef, useState } from "react";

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
  const { t } = useLanguage();
  const hasGallery = (project.images?.length ?? 0) > 0 || (project.videos?.length ?? 0) > 0;
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [loadedVideos, setLoadedVideos] = useState<Set<number>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index || "0", 10);
            const isVideoEl = entry.target.dataset.type === "video";
            if (isVideoEl) {
              setLoadedVideos(prev => new Set(prev).add(index));
            } else {
              setLoadedImages(prev => new Set(prev).add(index));
            }
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "100px", threshold: 0.1 }
    );

    return () => observerRef.current?.disconnect();
  }, []);

  const registerElement = (element: HTMLElement | null, index: number, type: "image" | "video") => {
    if (element && observerRef.current) {
      element.dataset.index = index.toString();
      element.dataset.type = type;
      observerRef.current.observe(element);
    }
  };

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
            {/* Main thumbnail — skip if it's a video */}
            {!isVideo(project.image) && (
              <img
                ref={(el) => registerElement(el, 0, "image")}
                src={project.image}
                alt={project.title}
                className="w-full rounded-xl"
                loading="eager"
                fetchPriority="high"
                style={{ opacity: loadedImages.has(0) ? 1 : 0, transition: "opacity 0.3s ease" }}
              />
            )}

            {/* Videos */}
            {project.videos
              ?.filter((v) => v.trim() !== "")
              .map((vid, i) => (
                <div key={i} ref={(el) => registerElement(el, i, "video")}>
                  <video
                    src={vid}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full rounded-xl"
                    poster={project.images?.[0] || project.image}
                    style={{ opacity: loadedVideos.has(i) ? 1 : 0, transition: "opacity 0.3s ease" }}
                  />
                </div>
              ))}

            {/* Additional images */}
            {project.images
              ?.filter((img) => img.trim() !== "")
              .map((img, i) => (
                <img
                  key={i}
                  ref={(el) => registerElement(el, i + 1, "image")}
                  src={img}
                  alt={`${project.title} ${i + 1}`}
                  className="w-full rounded-xl"
                  width={800} height={600} loading="lazy"
                  style={{ opacity: loadedImages.has(i + 1) ? 1 : 0, transition: "opacity 0.3s ease" }}
                />
              ))}
          </div>
        ) : (
          <>
            {project.videos?.[0] ? (
              <video
                src={project.videos[0]}
                controls
                playsInline
                preload="metadata"
                className="w-full h-auto max-h-[80vh] rounded-xl"
                poster={project.image}
              />
            ) : (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto max-h-[80vh] rounded-xl"
                loading="eager"
                fetchPriority="high"
              />
            )}
          </>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
