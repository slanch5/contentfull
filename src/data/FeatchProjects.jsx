import { createClient } from "contentful";
import { useEffect, useState } from "react";
const client = createClient({
  space: "snkcoas5573u",
  environment: "master",
  accessToken: import.meta.env.VITE_API_KEY,
});

export const useFeatchProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const gatData = async () => {
    try {
      const response = await client.getEntries({
        content_type: "projects",
        include: 2,
      });

      const projects = response.items.map((project) => {
        const { title, url, projectsImg } = project.fields;

        const id = project.sys.id;
        const img = projectsImg?.fields?.file?.url
          ? "https:" + projectsImg.fields.file.url // 👈 projectsImg
          : null;

        return { title, url, img, id };
      });
      setProjects(projects);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    gatData();
  }, []);
  return { projects, loading };
};

export function FeatchProjects() {
  return <div>FeatchProjects</div>;
}

export default FeatchProjects;
