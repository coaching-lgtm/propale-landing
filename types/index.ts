export interface ClientConfig {
  slug: string;
  clientName: string;
  contactName: string;
  contactClient?: string;
  meetingDate: string;
  colors: {
    primary: string;
    accent: string;
  };
  pricing: {
    total: string;
    details: string;
  };
  content: ClientContent;
}

export interface ClientContent {
  welcome: WelcomeSection;
  programContext?: ProgramContextSection;
  needs: NeedsSection;
  approach: ApproachSection;
  modules: ModulesSection;
  investment: InvestmentSection;
  methods?: MethodsSection;
  kpis: KPISection;
  resources: ResourcesSection;
}

export interface WelcomeSection {
  title: string;
  paragraphs: string[];
}

export interface ProgramContextSection {
  title: string;
  intro: string;
  changes: ProgramChange[];
}

export interface ProgramChange {
  title: string;
  description: string;
}

export interface NeedsSection {
  title: string;
  intro: string;
  items: NeedItem[];
}

export interface NeedItem {
  title: string;
  problem?: string;
  expectation?: string;
  details?: string[];
}

export interface ApproachSection {
  title: string;
  intro: string;
  philosophy: string;
  participants: string;
  methodology: MethodologyItem[];
  themes: string[];
}

export interface MethodologyItem {
  icon: string;
  text: string;
}

export interface ModulesSection {
  title: string;
  sessions: Session[];
  individualSessions: IndividualSession[];
  shadowing: ShadowingInfo;
  signature: SignatureInfo;
}

export interface Session {
  number: number;
  title: string;
  emoji?: string;
  objectives: string[];
  content: ContentItem[];
  deliverables: string[];
}

export interface IndividualSession {
  number: number;
  timing: string;
  objectives: string;
  content: string[];
}

export interface ShadowingInfo {
  frequency: string;
  objectives: string[];
}

export interface SignatureInfo {
  tagline: string;
  principles: string[];
}

export interface ContentItem {
  title: string;
  description: string;
}

export interface InvestmentSection {
  title: string;
  includes: IncludesItem[];
  reference: string;
  calculation: string;
  extras: string[];
  total: string;
  totalUnit?: string;
  devisNote: string;
}

export interface IncludesItem {
  icon: string;
  title: string;
  details: string;
}

export interface MethodsSection {
  title: string;
  methodsList: string[];
  deliverables: string[];
  kpisTracked: string[];
}

export interface KPISection {
  title: string;
  results: KPIResult[];
  futureNote: string;
}

export interface KPIResult {
  company: string;
  emoji: string;
  metric: string;
  value: string;
  description: string;
}

export interface ResourcesSection {
  website: ResourceLink;
  youtube: ResourceLink;
  notionInfo: string[];
}

export interface ResourceLink {
  label: string;
  url: string;
}
