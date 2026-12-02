import Seo from '../components/seo/Seo.jsx';
import Hero from '../components/home/Hero.jsx';
import Highlights from '../components/home/Highlights.jsx';
import Welcome from '../components/home/Welcome.jsx';
import PopularTreatments from '../components/home/PopularTreatments.jsx';
import AlignerFeature from '../components/home/AlignerFeature.jsx';
import WhyChoose from '../components/home/WhyChoose.jsx';
import TeamPreview from '../components/home/TeamPreview.jsx';
import Facilities from '../components/home/Facilities.jsx';
import GalleryPreview from '../components/home/GalleryPreview.jsx';
import Testimonials from '../components/home/Testimonials.jsx';
import BookingSection from '../components/home/BookingSection.jsx';
import FaqSection from '../components/home/FaqSection.jsx';
import LatestArticles from '../components/home/LatestArticles.jsx';
import LocationSection from '../components/home/LocationSection.jsx';
import BookingCTA from '../components/ui/BookingCTA.jsx';

export default function Home() {
  return (
    <>
      <Seo
        title={null}
        path="/"
        description="DR ALLWYN DENTAL is a dental clinic in Erode, Tamil Nadu offering personalised dental care – check-ups, root canal treatment, clear aligners, implants, cosmetic and children's dentistry."
      />
      <Hero />
      <Highlights />
      <Welcome />
      <PopularTreatments />
      <AlignerFeature />
      <WhyChoose />
      <TeamPreview />
      <Facilities />
      <GalleryPreview />
      <Testimonials />
      <BookingSection />
      <FaqSection />
      <LatestArticles />
      <LocationSection />
      <BookingCTA />
    </>
  );
}
