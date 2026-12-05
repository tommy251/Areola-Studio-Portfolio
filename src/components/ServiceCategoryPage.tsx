import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useEffect, useRef, useState } from "react";
import HorizontalPortfolio, { projects as allProjects, PortfolioProject } from "./HorizontalPortfolio";

interface ServiceCategoryPageProps {
  category: string;
  titleKey: string;
  descriptionKey?: string;
  projectIds: string[];
}

const ServiceCategoryPage = ({ category, titleKey, descriptionKey, projectIds }: ServiceCategoryPageProps) => {
  const { t } = useLanguage();

  // Filter projects for this category
  const categoryProjects = useRef(allProjects.filter(p => projectIds.includes(p.id))).current;

  // Preload images for this category
  useEffect(() => {
    categoryProjects.forEach(project => {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = project.image;
      document.head.appendChild(link);
    });
  }, [categoryProjects]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center px-6 md:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/20" />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">{t("services")}</span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[0.9] tracking-tight uppercase text-gradient-orange">
              {t(titleKey)}
            </h1>
          </motion.div>

          {descriptionKey && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              {t(descriptionKey)}
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex items-center justify-center gap-2"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {categoryProjects.length} {t("projects")}
            </span>
            <span className="h-1 w-1 rounded-full bg-primary" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {t("scrollToExplore")}
            </span>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="relative py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          {/* Category Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <Link
                  to={`/project/${project.id}`}
                  className="block"
                  data-cursor-hover
                >
                  {/* Project Thumbnail */}
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted mb-4">
                    {project.videos && project.videos.length > 0 ? (
                      <video
                        src={project.videos[0]}
                        muted
                        loop
                        playsInline
                        autoPlay
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        preload="metadata"
                        poster={project.image}
                      />
                    ) : (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        width={400} height={300} loading="lazy"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* View Project Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                        View Project
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-1">
                          <path d="M5 12h14M12 19l-7-7 7-7" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="text-left">
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {project.category} <span className="ml-2 opacity-60">({project.code})</span>
                    </p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {categoryProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">{t("noProjectsInCategory")}</p>
            </div>
          )}

          {/* Back to Home */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-16 text-center"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-full text-sm font-medium hover:bg-muted transition-colors"
              data-cursor-hover
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              {t("backToHome")}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServiceCategoryPage;
