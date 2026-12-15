export type WorkTab = 'films' | 'experiments' | 'reactions';

export interface CraftSkillItem {
  id: string;
  category: string;
  title: string;
  detail: string;
  badge: string;
}

export interface FilmProject {
  id: string;
  tab: WorkTab;
  title: string;
  year: string;
  tagline: string;
  roleSummary: string;
  tags: string[];
  posterImage: string;
  posterCaption: string;
  previewVideoSrc?: string;
  accolade?: string;
  synopsis: string;
  credits: Array<{ label: string; value: string }>;
  galleryImages?: Array<{ src: string; caption: string }>;
  videos?: Array<{ title: string; src: string; badge: string }>;
  instagramEmbedUrl?: string;
  posterTheme: 'crimson' | 'steel' | 'midnight' | 'amber' | 'coastal' | 'noir';
}

export interface InstagramGridItem {
  id: string;
  shortcode: string;
  mediaType: 'reel' | 'post';
  title: string;
  caption: string;
  collabLine: string;
  creditsNote?: string;
  likesLabel?: string;
  permalink: string;
  embedUrl: string;
  badge: string;
  localVideoFallback?: string;
  localPosterFallback?: string;
}

export interface ProcessDrawerItem {
  id: string;
  stepNumber: string;
  label: string;
  headline: string;
  description: string;
  metricTag: string;
}

export interface MakingOfChapter {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  location: string;
  coverImage: string;
  accentColor: string;
  tapeLabel: string;
  storyNote: string;
  captionHandwritten: string;
  relatedProjectId?: string;
  videoSrc?: string;
}

export interface KitbashLetterItem {
  letter: string;
  word: string;
  detail: string;
  hardwareHint: string;
}
