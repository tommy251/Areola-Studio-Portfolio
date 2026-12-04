import ServiceCategoryPage from "@/components/ServiceCategoryPage";

const BrandIdentity = () => (
  <ServiceCategoryPage
    category="branding"
    titleKey="brandIdentity"
    descriptionKey="brandIdentityDesc"
    projectIds={["vital-hr", "habitat", "latropik"]}
  />
);

export default BrandIdentity;