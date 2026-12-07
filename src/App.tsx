import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useParams, useNavigate } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { projects } from "@/components/HorizontalPortfolio";
import ProjectDetail from "@/components/ProjectDetail";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import BrandIdentity from "./pages/BrandIdentity";
import GraphicDesign from "./pages/GraphicDesign";
import VideoEditing from "./pages/VideoEditing";
import SocialMediaDesign from "./pages/SocialMediaDesign";
import BrandStrategy from "./pages/BrandStrategy";

const queryClient = new QueryClient();

const ProjectRoutePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <NotFound />;
  }

  return <ProjectDetail project={project} onClose={() => navigate(-1)} />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services/brand-identity" element={<BrandIdentity />} />
            <Route path="/services/graphic-design" element={<GraphicDesign />} />
            <Route path="/services/video-editing" element={<VideoEditing />} />
            <Route path="/services/social-media-design" element={<SocialMediaDesign />} />
            <Route path="/services/brand-strategy" element={<BrandStrategy />} />
            <Route path="/project/:id" element={<ProjectRoutePage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;