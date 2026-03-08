import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { AvailableMovies } from '../components/AvailableMovies';
import { SelectedMovies } from '../components/SelectedMovies';
import { RecommendedSection } from '../components/RecommendedSection';

export default function ShowsPage() {
  return (
    <>
      {/* Featured Carousel */}
      <FeaturedCarousel />

      {/* Content Sections */}
      <div className="space-y-8 pb-20">
        {/* Available Shows */}
        <AvailableMovies />

        {/* Selected Shows */}
        <SelectedMovies />

        {/* Recommended for You */}
        <RecommendedSection />
      </div>
    </>
  );
}
