import { readYaml } from './content';

interface SiteSettings {
  name: string;
  full_name: string;
  institution: string;
  description: string;
  address: string;
  director_slug: string;
  logo: string;
  favicon: string;
  social_links: { label: string; url: string; icon: string }[];
  about: string[];
}

export const site = readYaml<SiteSettings>('site.yml');
