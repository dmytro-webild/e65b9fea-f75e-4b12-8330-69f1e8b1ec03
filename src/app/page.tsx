"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="largeSmall"
        background="circleGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Collections",
          id: "#products",
        },
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQs",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Sanitary & Plumbing Stores"
      button={{
        text: "Get a Quote",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "radial-gradient",
      }}
      title="Transform Your Bathroom Into Modern Luxury"
      description="Discover premium sanitary ware, designer faucets, and plumbing solutions crafted for homes and businesses. Trusted by Kolkata's discerning homeowners, architects, and professionals for over a decade."
      buttons={[
        {
          text: "Explore Premium Collections",
          href: "#products",
        },
        {
          text: "Visit Our Showroom Today",
          href: "#contact",
        },
        {
          text: "Request Expert Consultation",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-bathroom-design-with-modern-fixtures-marble-generated-by-ai_188544-21598.jpg?_wi=1",
          imageAlt: "Luxury modern bathroom interior design with elegant white marble.",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-champoos-bucket-with-green-plants-bath_181624-29114.jpg?_wi=1",
          imageAlt: "Contemporary bathroom with sleek design and a close-up of a designer faucet.",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-bathroom-with-small-space-contemporary-decor_23-2150836587.jpg?_wi=1",
          imageAlt: "Spacious luxury shower enclosure with rain shower head and elegant tiles.",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/home-interior-design-arrangement_23-2148986618.jpg",
          imageAlt: "Stylish powder room with a modern vanity and high-end fixtures.",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/small-bathroom-space-with-modern-style-furniture_23-2150864668.jpg",
          imageAlt: "Architectural bathroom interior featuring large windows and natural light.",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/photo-wall-texture-pattern_58702-14724.jpg",
          imageAlt: "Modern bathroom with black fixtures and dark tiles, showcasing a sleek aesthetic.",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={true}
      imagePosition="right"
      title="Experience Unmatched Quality & Expertise"
      description="As Kolkata's leading supplier of premium sanitary ware and plumbing solutions, we pride ourselves on sourcing the finest products from global brands. Our commitment extends beyond sales, offering expert consultation, precise project planning, and reliable after-sales support."
      bulletPoints={[
        {
          title: "Premium Product Curation",
          description: "Handpicked collections from world-renowned luxury brands like Jaquar, Kohler, and Cera, ensuring superior quality and design.",
        },
        {
          title: "Expert Consultation & Design",
          description: "Our experienced team provides personalized guidance, from conceptualization to selecting the perfect fittings for your space.",
        },
        {
          title: "Seamless Project Execution",
          description: "We offer end-to-end support for homeowners, architects, and contractors, ensuring timely delivery and professional installation.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/interior-design-neoclassical-style-with-furnishings-decor_23-2151199302.jpg"
      imageAlt="Interior of a luxury sanitary ware showroom with modern displays."
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Luxury Sanitary Ware",
          description: "Explore exquisitely designed toilets, basins, and bathtubs that blend timeless elegance with cutting-edge functionality.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/man-white-terry-bathrobe-filling-bathtub-with-water_259150-59739.jpg",
            imageAlt: "Digital rendering of a modern smart shower system with an interface.",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/male-hand-holding-electro-thermometer_1303-21822.jpg",
            imageAlt: "Modern smart toilet with bidet features and digital display.",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-bathroom-design-with-modern-fixtures-marble-generated-by-ai_188544-21598.jpg?_wi=2",
          imageAlt: "digital rendering modern smart shower system",
        },
        {
          title: "Designer Faucets & Showers",
          description: "Discover a diverse range of faucets and shower systems crafted to complement any bathroom aesthetic, offering both style and performance.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/steel-kitchen-faucet-vintage-style-closeup_169016-20013.jpg",
            imageAlt: "Sleek designer faucet in a minimalist kitchen setting.",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/empty-white-bathtub-decoration-interior_74190-8398.jpg",
            imageAlt: "Luxury bathtub with a smart control panel and elegant design.",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-champoos-bucket-with-green-plants-bath_181624-29114.jpg?_wi=2",
          imageAlt: "digital rendering modern smart shower system",
        },
        {
          title: "Advanced Plumbing Solutions",
          description: "From efficient water heaters to robust piping, we provide reliable and innovative plumbing systems for both residential and commercial projects.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/hand-turning-heater_23-2149339524.jpg",
            imageAlt: "Innovative tankless water heater with energy-efficient design.",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/modern-brewery-factory-interior-pipe-lines-other-equipment-tool-plant-workshop-industrial-background-metal-pipes-closeup-industrial-plant-inside-view-maze-pipes-background_645730-825.jpg",
            imageAlt: "High-pressure water pump for commercial building plumbing system.",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/modern-bathroom-with-small-space-contemporary-decor_23-2150836587.jpg?_wi=2",
          imageAlt: "digital rendering modern smart shower system",
        },
      ]}
      showStepNumbers={false}
      title="Our Premium Product Range"
      description="Explore our curated selection designed to elevate any space. From elegant sanitary ware to innovative plumbing systems, we offer solutions that blend aesthetics with superior functionality."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "product-1",
          name: "Freestanding Acrylic Bathtub",
          price: "₹95,000",
          imageSrc: "http://img.b2bpic.net/free-photo/japandi-bathroom-interior-design-with-wooden-furniture_53876-143123.jpg",
          imageAlt: "Luxury freestanding acrylic bathtub in a minimalist bathroom.",
        },
        {
          id: "product-2",
          name: "Matte Black Rain Shower",
          price: "₹28,500",
          imageSrc: "http://img.b2bpic.net/free-photo/black-background-with-rocks-water_23-2149872551.jpg",
          imageAlt: "Designer matte black rain shower head with a sleek design.",
        },
        {
          id: "product-3",
          name: "Smart Bidet Toilet",
          price: "₹72,000",
          imageSrc: "http://img.b2bpic.net/free-photo/interior-modern-bathroom-with-window-overlooking-city_169016-26703.jpg",
          imageAlt: "Modern smart bidet toilet with advanced hygienic features.",
        },
        {
          id: "product-4",
          name: "Ceramic Vessel Sink",
          price: "₹18,200",
          imageSrc: "http://img.b2bpic.net/free-photo/arrangement-pf-bathroom-elements-self-care_23-2148883827.jpg",
          imageAlt: "Elegant round ceramic vessel sink for a contemporary vanity.",
        },
        {
          id: "product-5",
          name: "Waterfall Kitchen Faucet",
          price: "₹15,800",
          imageSrc: "http://img.b2bpic.net/free-photo/spring-spout-sink-design-bright-marble-wall_169016-69126.jpg",
          imageAlt: "Gourmet waterfall kitchen faucet with pull-down spray function.",
        },
        {
          id: "product-6",
          name: "Chrome Heated Towel Rail",
          price: "₹22,100",
          imageSrc: "http://img.b2bpic.net/free-photo/indoor-shot-young-woman-is-getting-out-shower-standing-wrapped-white-towels-looking-camera-with-happy-facial-expression-morning-routine_176532-15690.jpg",
          imageAlt: "Modern chrome heated towel rail for a luxury bathroom.",
        },
      ]}
      title="Featured Collections"
      description="Browse our exclusive product lines, featuring the latest in design innovation and timeless elegance. Find the perfect pieces for your next project."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Jaquar",
        "Kohler",
        "Cera",
        "Hindware",
        "Parryware",
        "Grohe",
        "Dornbracht",
        "Villeroy & Boch",
        "Toto",
        "American Standard",
      ]}
      title="Trusted by Industry Leaders"
      description="We partner with top architects, designers, and luxury brands to bring you the best in bathroom and plumbing solutions. Our collaborations ensure quality and innovation."
      showCard={false}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Priya Sharma",
          role: "Architect",
          company: "Design & Build Associates",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/older-woman-with-blueprints_1149-1156.jpg",
          imageAlt: "Priya Sharma, Architect",
        },
        {
          id: "2",
          name: "Rahul Kapoor",
          role: "Contractor",
          company: "Kolkata Builders Ltd.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/successful-architect-with-safety-helmet_23-2148242912.jpg",
          imageAlt: "Rahul Kapoor, Contractor",
        },
        {
          id: "3",
          name: "Ananya Ghosh",
          role: "Homeowner",
          company: "Private Residence",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-lady-poses-before-dark-wooden-windows_8353-465.jpg",
          imageAlt: "Ananya Ghosh, Homeowner",
        },
        {
          id: "4",
          name: "Vikram Singh",
          role: "Interior Designer",
          company: "Opulent Spaces Studio",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/female-graphic-artist-sketching-her-studio-working-laptop-reading-magazine-inspiration-creative-professional_197531-30732.jpg",
          imageAlt: "Vikram Singh, Interior Designer",
        },
        {
          id: "5",
          name: "Dr. Rina Das",
          role: "Business Owner",
          company: "The Grand Hotel",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/friendly-successful-business-woman-posing-with-arms-crossed_74855-2813.jpg",
          imageAlt: "Dr. Rina Das, Business Owner",
        },
      ]}
      kpiItems={[
        {
          value: "10+",
          label: "Years in Service",
        },
        {
          value: "500+",
          label: "Projects Completed",
        },
        {
          value: "98%",
          label: "Client Satisfaction",
        },
      ]}
      title="What Our Clients Say"
      description="Our commitment to excellence is reflected in the satisfaction of our diverse clientele. Hear from homeowners, architects, and contractors who have experienced the difference in quality and service."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "20+",
          description: "Years of Industry Experience",
        },
        {
          id: "m2",
          value: "1000+",
          description: "Happy Customers Across Kolkata",
        },
        {
          id: "m3",
          value: "50+",
          description: "Luxury Brands Carried",
        },
      ]}
      title="Our Impact in Numbers"
      description="Celebrating over two decades of dedicated service and trusted partnerships in the Kolkata region. Our growth is a testament to our commitment to quality, innovation, and client satisfaction."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq1",
          title: "What brands of sanitary ware do you carry?",
          content: "We proudly feature premium brands such as Jaquar, Kohler, Cera, Hindware, Parryware, and imported luxury fittings from Grohe, Dornbracht, Villeroy & Boch, and Toto, ensuring a wide selection of high-quality products.",
        },
        {
          id: "faq2",
          title: "Do you offer installation services?",
          content: "While we primarily supply products, we can recommend trusted and certified plumbing professionals in Kolkata who are experienced in installing our range of luxury sanitary ware and plumbing solutions.",
        },
        {
          id: "faq3",
          title: "Can I get a personalized consultation for my bathroom renovation project?",
          content: "Absolutely! We offer expert consultations where our specialists guide you through product selection, design integration, and technical specifications to ensure your vision comes to life seamlessly.",
        },
        {
          id: "faq4",
          title: "What is your return policy?",
          content: "Our return policy allows for returns of unused and undamaged products within 15 days of purchase, provided they are in original packaging. Custom orders or specific luxury items may have different terms, which will be discussed at the time of purchase.",
        },
        {
          id: "faq5",
          title: "Do you provide bulk discounts for contractors and architects?",
          content: "Yes, we offer competitive pricing and special bulk discounts for our partners in the construction and architecture industry. Please contact our sales team to discuss your project requirements.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find answers to common questions about our products, services, and the purchasing process. We're here to provide clarity and support for all our clients, from homeowners to industry professionals."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      text="Ready to elevate your space? Contact us today for a personalized consultation or visit our showroom to explore our exquisite collections. Our experts are here to guide you in transforming your vision into reality."
      buttons={[
        {
          text: "Get in Touch",
          href: "mailto:info@sanitaryplumbingkolkata.com",
        },
        {
          text: "Locate Our Showroom",
          href: "https://maps.google.com/?q=Sanitary+Plumbing+Stores+Kolkata",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Collections",
              href: "#products",
            },
            {
              label: "Partnerships",
              href: "#social-proof",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQs",
              href: "#faq",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Consultation",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Sanitary & Plumbing Stores"
      copyrightText="© 2024 Sanitary & Plumbing Stores. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
