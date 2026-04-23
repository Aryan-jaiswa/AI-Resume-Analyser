import ClassicTemplate from "../../assets/templates/ClassicTemplate";
import MinimalImageTemplate from "../../assets/templates/MinimalImageTemplate";
import MinimalTemplate from "../../assets/templates/MinimalTemplate";
import ModernTemplate from "../../assets/templates/ModernTemplate";

const templates = {
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
  modern: ModernTemplate,
  "minimal-image": MinimalImageTemplate,
};

const ResumeTemplateRenderer = ({ data, accentColor, template }) => {
  const Template = templates[template] || MinimalImageTemplate;

  return <Template data={data} accentColor={accentColor} />;
};

export default ResumeTemplateRenderer;
