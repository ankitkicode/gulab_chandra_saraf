import Hero from '../components/sections/Hero';
import FeaturedCollections from '../components/sections/FeaturedCollections';
import BridalShowcase from '../components/sections/BridalShowcase';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Testimonials from '../components/sections/Testimonials';
import HomeCTA from '../components/sections/HomeCTA';

const Home = () => {
  return (
    <div className="w-full overflow-hidden">
      <Hero />
      <FeaturedCollections />
      <BridalShowcase />
      <WhyChooseUs />
      <Testimonials />
      <HomeCTA />
    </div>
  );
};

export default Home;
