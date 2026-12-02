
import CustomerLogos from "./components/CustomerLogos"
import TestimonialSlider from "./components/TestimonialSlider"
import RowHeader from "./components/RowHeader";
import HeroBanner from "./components/HeroBanner";

import { testimonialData } from "./data/testimonialData"  

const homePageLogos = [
  { src: "https://www.sage.com/en-ie/-/media/images/sagedotcom/master/logos/homepage%20social%20proof/radisson.svg?iar=0&hash=E56327F7600D2DC06099FAD6BCAB4EFD", alt: "Radisson" },
  { src: "https://www.sage.com/en-ie/-/media/images/sagedotcom/master/logos/homepage%20social%20proof/channel-4.svg?iar=0&hash=18465F5780A971C5A739C73BA477F242", alt: "Channel 4" },
  { src: "https://www.sage.com/en-ie/-/media/images/sagedotcom/master/logos/homepage%20social%20proof/avis.svg?iar=0&hash=9F39B79A3DCD1080E4DA507F15EE768B", alt: "Avis" },
  { src: "https://www.sage.com/en-ie/-/media/images/sagedotcom/master/logos/homepage%20social%20proof/pukka-pad.svg?iar=0&hash=402B539E67228957BA00B01FDAB58C3B", alt: "Pukka Pad" },
  { src: "https://www.sage.com/en-ie/-/media/images/sagedotcom/master/logos/homepage%20social%20proof/aveva.svg?iar=0&hash=D46BC18F89992F66DD46E458C4377317", alt: "Aveva" },
];

const HomePage = () => {
  return (
    <div className="next-home-container">
      <HeroBanner title="Welcome to Saiste Next 2.0" subtitle="Your gateway to next-gen accounting products" />
      <CustomerLogos logos={homePageLogos}/>
      <div className="next-dark">
        <RowHeader title="Meet our customers" subtitle="" />
        <TestimonialSlider testimonials = {testimonialData} />
      </div>
    </div>
  )
}

export default HomePage
