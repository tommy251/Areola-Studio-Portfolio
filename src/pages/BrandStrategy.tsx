import ServiceCategoryPage from "@/components/ServiceCategoryPage";

const BrandStrategy = () => (
  <ServiceCategoryPage
    category="brand-strategy"
    titleKey="brandStrategy"
    descriptionKey="brandStrategyDesc"
    projectIds={["vital-hr", "habitat", "latropik"]}
  />
);

export default BrandStrategy;