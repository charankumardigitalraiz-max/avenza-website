// ─── Page & Section Data Types ────────────────────────────────────────────────

export interface ButtonConfig {
  enable: boolean;
  label: string;
  link: string;
}

export interface FeatureItem {
  logo: string;
  title: string;
  is_starred: boolean;
}

export interface OurFeaturesSection {
  enable?: boolean;
  badge?: string;
  title: string;
  content?: string;
  subtitle?: string;
  items: FeatureItem[];
}

export interface Homepage {
  banner: {
    title: string;
    content: string;
    button_primary: ButtonConfig;
    button_secondary: ButtonConfig;
  };
  main_features: {
    enable: boolean;
    title: string;
    content: string;
    items: string[];
  };
  value_props: {
    enable: boolean;
    title: string;
    content: string;
    items: Array<{ logo: string; title: string; list: string[] }>;
  };
  our_features: OurFeaturesSection;
  testimonial_quote: {
    enable: boolean;
    title: string;
    quote: string;
  };
  single_testimonial: {
    enable: boolean;
    stats: Array<{ value: string; label: string }>;
    testimonial: {
      quote: string;
      avatar: string;
      name: string;
      company: string;
    };
  };
  growth_process: {
    enable: boolean;
    title: string;
    items: Array<{ logo: string; title: string; content: string }>;
    button: ButtonConfig;
  };
  integrations: {
    enable: boolean;
    title: string;
    items: Array<{ image: string; alt: string }>;
  };
  lead_generation: {
    enable: boolean;
    badge?: string;
    title: string;
    subtitle: string;
    content: string;
    list: string[];
    image: string;
    button: ButtonConfig;
  };
  pricing: {
    enable: boolean;
    title: string;
    content: string;
  };
}

export interface Features {
  title: string;
  meta_title?: string;
  description?: string;
  image?: string;
  draft?: boolean;
  banner: {
    title: string;
    content: string;
    button_primary: ButtonConfig;
    button_secondary: ButtonConfig;
    image: string;
  };
  partners: {
    enable: boolean;
    badge: string;
    title: string;
  };
  smart_platform: {
    enable: boolean;
    title: string;
    cards: Array<{
      title: string;
      subtitle: string;
      image: string;
      classNames?: string;
    }>;
  };
  service_features: {
    enable: boolean;
    items: Array<{
      title: string;
      image: string;
      reverse: boolean;
      items: Array<{ icon: string; title: string; content: string }>;
    }>;
  };
}

export interface Integrations {
  title: string;
  meta_title?: string;
  description?: string;
  image?: string;
  draft?: boolean;
  page_header: {
    title: string;
  };
  integrations: {
    enable: boolean;
    items: Array<{ icon: string; class: string; title: string }>;
  };
}

export interface About {
  title: string;
  meta_title?: string;
  description?: string;
  image?: string;
  draft?: boolean;
  page_header: {
    title: string;
    subtitle: string;
    image: string;
  };
  stats: {
    enable: boolean;
    items: Array<{ value: string; label: string }>;
  };
  our_team: {
    enable: boolean;
    badge: string;
    title: string;
    members: Array<{ image: string; name: string; role: string }>;
  };
  core_values: OurFeaturesSection;
}

export interface Contact {
  title: string;
  meta_title?: string;
  description?: string;
  image?: string;
  draft?: boolean;
  page_header?: {
    title: string;
    subtitle: string;
  };
  contact_info?: {
    enable: boolean;
    items: Array<{
      type: string;
      title: string;
      detail: string;
      link?: string;
      icon?: string;
    }>;
  };
}

export interface Pricing {
  title: string;
  meta_title?: string;
  description?: string;
  page_header?: {
    badge?: string;
    title: string;
    content: string;
  };
  toggler?: {
    monthly_label: string;
    yearly_label: string;
  };
  plans: Array<{
    title: string;
    price: string;
    yearly_price: string;
    is_featured?: boolean;
    offer_text?: string;
    button: ButtonConfig;
    description?: string;
    features?: Array<{ label: string; included: boolean; tooltip?: string }>;
  }>;
}

export interface CaseStudy {
  title: string;
  meta_title?: string;
  description?: string;
  image?: string;
  draft?: boolean;
  page_header: {
    badge: string;
    title: string;
    content: string;
  };
}

export interface BlogIndex {
  title: string;
  meta_title?: string;
  description?: string;
  image?: string;
  draft?: boolean;
  page_header: {
    title: string;
    featured_post?: string;
  };
  featured_post?: { enable: boolean };
  latest_posts?: { enable: boolean; title: string };
}

export interface Careers {
  title: string;
  meta_title?: string;
  description?: string;
  image?: string;
  draft?: boolean;
  page_header: {
    title: string;
  };
  gallery?: {
    enable: boolean;
    items: Array<{ src: string; alt: string; class: string }>;
  };
  what_we_offer?: {
    enable: boolean;
    title: string;
    subtitle: string;
    offers: Array<{ logo: string; title: string; list: string[] }>;
  };
  staff_testimonials?: {
    enable: boolean;
    title: string;
    items: Array<{
      quote: string;
      avatar: string;
      name: string;
      designation: string;
    }>;
  };
  open_positions?: { enable: boolean };
}

export interface CtaSection {
  enable: boolean;
  badge?: string;
  title: string;
  description: string;
  button?: ButtonConfig;
}

export interface FaqSection {
  enable: boolean;
  title: string;
  description: string;
  button?: ButtonConfig;
  items: Array<{ question: string; answer: string }>;
}

export interface BrandsSection {
  enable: boolean;
  title: string;
  images: Array<{ src: string; alt: string }>;
}

export interface OurStorySection {
  enable: boolean;
  badge?: string;
  title: string;
  ceo: {
    image: string;
    name: string;
    role: string;
  };
  letter: string;
  letter_points_title?: string;
  letter_points?: string[];
  closing_content?: string;
  button?: ButtonConfig;
}

export interface TestimonialSection {
  enable: boolean;
  title: string;
  testimonials: Array<{
    name: string;
    designation: string;
    poster: string;
    content: string;
    video?: string;
  }>;
}

export interface ComparisonRowSection {
  enable: boolean;
  badge?: string;
  title: string;
  price_suffix?: string;
  items: Array<{
    title: string;
    price?: string;
    outcome?: string;
    images: string[];
  }>;
}

export interface BusinessNeedsSection {
  enable: boolean;
  badge?: string;
  title: string;
  items: Array<{
    image: string;
    number: string;
    title: string;
    content: string;
  }>;
}

// ─── Config File Types ────────────────────────────────────────────────────────

export interface NavLink {
  name: string;
  url: string;
}

export interface Menu {
  main: NavLink[];
  footer_col_1_title: string;
  footer_col_2_title: string;
  footer_col_3_title: string;
  footer_primary: NavLink[];
  footer_resource: NavLink[];
  footer_legal: NavLink[];
}

export interface SocialLink {
  name: string;
  icon: string;
  link: string;
}

export interface SocialType {
  main: SocialLink[];
}
