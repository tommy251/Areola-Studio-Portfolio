import ServiceCategoryPage from "@/components/ServiceCategoryPage";

const GraphicDesign = () => (
  <ServiceCategoryPage
    category="graphic-design"
    titleKey="graphicDesignService"
    descriptionKey="graphicDesignDesc"
    projectIds={["vital-hr", "habitat", "latropik"]}
  />
);

export default GraphicDesign;