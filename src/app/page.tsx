"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Award, CheckCircle, Shield, Sparkles, Star, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Formula",
          id: "formula",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="The Aesthetic Chemist"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "sparkles-gradient",
      }}
      title="Science. Precision. Beauty."
      description="Where clinical science meets aesthetic artistry. We bring a precise, evidence-based approach to every treatment."
      tag="Precision Aesthetic Medicine"
      buttons={[
        {
          text: "Consultation",
          href: "#contact",
        },
        {
          text: "Explore",
          href: "#services",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/detail-garbage-plastic-cups_23-2148393481.jpg",
          imageAlt: "modern medical clinic interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-with-arm-crossed-standing-optics-clinic_23-2148241454.jpg",
          imageAlt: "precise clinical medical equipment",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-bubbles-gradient-blurred-background_23-2148205217.jpg",
          imageAlt: "Abstract bubbles on gradient blurred background",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-defocused-lights-blue_23-2147786023.jpg",
          imageAlt: "Close-up defocused lights on blue",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-diagnoses-white-illness-team-clean_1291-20.jpg",
          imageAlt: "closeup diagnoses white illness team clean",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Trusted by 1000+ satisfied clients"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Sparkles,
          title: "Anti-Wrinkle Injections",
          description: "Precision treatments delivering natural results while maintaining your unique expression.",
        },
        {
          icon: Shield,
          title: "Dermal Fillers",
          description: "Premium fillers scientifically formulated to restore volume and enhance contours.",
        },
        {
          icon: Award,
          title: "Lip Enhancement",
          description: "Expert artistry creating fuller, beautifully proportioned lips.",
        },
        {
          icon: Zap,
          title: "Skin Rejuvenation",
          description: "Advanced facial treatments addressing texture and luminosity.",
        },
        {
          icon: Star,
          title: "Advanced Facial",
          description: "Comprehensive treatments formulated for your unique skin chemistry.",
        },
        {
          icon: CheckCircle,
          title: "Consultation",
          description: "In-depth analysis to create your bespoke treatment plan.",
        },
      ]}
      title="Treatment Menu"
      description="Our evidence-based treatments, meticulously formulated to your unique skin chemistry."
    />
  </div>

  <div id="formula" data-section="formula">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="The Formula"
      tag="Our Proven Process"
      metrics={[
        {
          id: "m1",
          value: "1",
          description: "Analyse skin chemistry and goals",
        },
        {
          id: "m2",
          value: "2",
          description: "Formulate bespoke treatment plan",
        },
        {
          id: "m3",
          value: "3",
          description: "Transform with clinical precision",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      tag="Clinical Excellence"
      title="About The Aesthetic Chemist"
      buttons={[
        {
          text: "Book Consultation",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah M.",
          role: "Client",
          company: "Bristol",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-executives-shaking-hands-near-lift_107420-65783.jpg",
        },
        {
          id: "t2",
          name: "Jessica T.",
          role: "Client",
          company: "Bristol",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-sitting-clinic_107420-65222.jpg",
        },
        {
          id: "t3",
          name: "Charlotte N.",
          role: "Client",
          company: "Bristol",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/male-make-up-look-holding-brush_23-2148784359.jpg",
        },
        {
          id: "t4",
          name: "Hollie L.",
          role: "Client",
          company: "Bristol",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-smiling-adult-woman-leaning-wall_1262-1759.jpg",
        },
        {
          id: "t5",
          name: "Georgia T.",
          role: "Client",
          company: "Bristol",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-bride-before-event_23-2149860780.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "1000+",
          label: "Happy Clients",
        },
        {
          value: "99%",
          label: "Client Satisfaction",
        },
        {
          value: "15+",
          label: "Years Experience",
        },
      ]}
      title="Client Reviews"
      description="Hear from our clients about their transformative experiences."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Begin Your Journey"
      description="Schedule your in-depth skin consultation. Let us analyse, formulate, and transform."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your concerns",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/woman-with-doctor-cosmetology-studio_1157-33838.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="AESTHETIC CHEMIST"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Phone: 0117 XXX XXXX",
              href: "tel:01170000000",
            },
            {
              label: "Email: hello@aestheticchemist.co.uk",
              href: "mailto:hello@aestheticchemist.co.uk",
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
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
