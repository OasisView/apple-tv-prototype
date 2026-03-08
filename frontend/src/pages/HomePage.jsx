import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { AvailableMovies } from '../components/AvailableMovies';
import { SelectedMovies } from '../components/SelectedMovies';
import { RecommendedSection } from '../components/RecommendedSection';

export default function HomePage() {
  return (
    <>
      {/* Featured Carousel */}
      <FeaturedCarousel />

      {/* Content Sections */}
      <div className="space-y-8 pb-20">
        {/* Available Movies */}
        <AvailableMovies />

        {/* Selected Movies */}
        <SelectedMovies />

        {/* Recommended for You */}
        <RecommendedSection />
      </div>
    </>
  );
}
