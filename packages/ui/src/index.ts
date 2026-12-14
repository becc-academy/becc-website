// Shared UI components for BECC monorepo
// Styles
import './styles.css';

export { Button } from './components/Button';

// Common Components
export type { ICustomSelectProps, ISelectOption } from './common/CustomSelect';
export { CustomSelect } from './common/CustomSelect';

// Website Components
export type { IAboutSectionProps } from './website/AboutSection';
export { AboutSection } from './website/AboutSection';
export { BeccFooter } from './website/BeccFooter';
export type { IContactFormProps, IFormData } from './website/ContactForm';
export { ContactForm } from './website/ContactForm';
export type { ICTASectionProps } from './website/CTASection';
export { CTASection } from './website/CTASection';
export { CustomScrollbar } from './website/CustomScrollbar';
export type { IEventBannerProps } from './website/EventBanner';
export { EventBanner } from './website/EventBanner';
export type { IEventCardProps } from './website/EventCard';
export { EventCard } from './website/EventCard';
export type {
  IEventRegistrationFormData,
  IEventRegistrationModalProps,
} from './website/EventRegistrationModal';
export { EventRegistrationModal } from './website/EventRegistrationModal';
export type { IFeatureCardProps } from './website/FeatureCard';
export { FeatureCard } from './website/FeatureCard';
export type { IFooterLink, IFooterProps, IFooterSection, ISocialLink } from './website/Footer';
export { Footer } from './website/Footer';
export type { IGalleryImage, IGalleryProps } from './website/Gallery';
export { Gallery } from './website/Gallery';
export type { IHeaderProps, INavLink } from './website/Header';
export { Header } from './website/Header';
export type { IHeroProps, IHeroStat } from './website/Hero';
export { Hero } from './website/Hero';
export type { ILazyImageProps } from './website/LazyImage';
export { LazyImage } from './website/LazyImage';
export type { IMetricCardProps } from './website/MetricCard';
export { MetricCard } from './website/MetricCard';
export type { IOptimizedImageProps } from './website/OptimizedImage';
export { OptimizedImage } from './website/OptimizedImage';
export type { IBreadcrumb, IPageTitleProps } from './website/PageTitle';
export { PageTitle } from './website/PageTitle';
export type { IPreloaderProps } from './website/Preloader';
export { Preloader } from './website/Preloader';
export type { IProgramCardProps, IProgramItemProps } from './website/ProgramCard';
export { ProgramCard, ProgramItem } from './website/ProgramCard';
export type { IScrollToTopProps } from './website/ScrollToTop';
export { ScrollToTop } from './website/ScrollToTop';
export type { ISectionTitleProps } from './website/SectionTitle';
export { SectionTitle } from './website/SectionTitle';
export type { IServiceAccordionItem, IServiceAccordionProps } from './website/ServiceAccordion';
export { ServiceAccordion } from './website/ServiceAccordion';
export type { IServiceCardProps } from './website/ServiceCard';
export { ServiceCard } from './website/ServiceCard';
export type { ISlideItem, ISliderProps } from './website/Slider';
export { Slider } from './website/Slider';
export type { ISmartImageProps } from './website/SmartImage';
export { SmartImage } from './website/SmartImage';
export type { ITab, ITabbedCardProps } from './website/TabbedCard';
export { TabbedCard } from './website/TabbedCard';
export type { ITeamCardProps } from './website/TeamCard';
export { TeamCard } from './website/TeamCard';
export type { ITestimonialCardProps } from './website/TestimonialCard';
export { TestimonialCard } from './website/TestimonialCard';
export type { ITimelineItem, ITimelineProps } from './website/Timeline';
export { Timeline } from './website/Timeline';
export type { IValueCardProps } from './website/ValueCard';
export { ValueCard } from './website/ValueCard';

// Utilities
export { cn } from './lib/utils';

// Hooks
export { formatCountdown, useCountdown } from './hooks/useCountdown';

// Animations
export * from './lib/animations';
