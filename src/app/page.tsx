"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmall"
        background="fluid"
        cardStyle="layered-gradient"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
      ]}
      brandName="Lumière"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Unveil Your Natural Glow"
      description="Experience the essence of purity with our artisan-crafted skincare solutions designed to nourish, revitalize, and illuminate your complexion."
      buttons={[
        {
          text: "Shop Collection",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/branch-near-rake-cosmetics_23-2147787970.jpg?_wi=1"
      showDimOverlay={true}
      showBlur={true}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/side-view-woman-with-albinism-posing-studio_23-2150535717.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-beauty-portrait_23-2149400943.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-man-with-white-flower_23-2149486776.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-wearing-makeup-with-thick-eyebrows_52683-119004.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-natural-young-woman-portrait_23-2148994713.jpg",
          alt: "User 5",
        },
      ]}
      avatarText="Trusted by 10,000+ glowing customers"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="Redefining Skincare Standards"
      buttons={[
        {
          text: "Our Philosophy",
          href: "#about",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Hydrating Moisturizer",
          price: "$45",
          imageSrc: "http://img.b2bpic.net/free-photo/ecofriendly-beauty-product_23-2150669121.jpg?_wi=1",
        },
        {
          id: "2",
          name: "Vitamin C Serum",
          price: "$65",
          imageSrc: "http://img.b2bpic.net/free-photo/serum-bottle-balanced-smooth-white-stones_9975-135599.jpg?_wi=1",
        },
        {
          id: "3",
          name: "Revitalizing Face Oil",
          price: "$55",
          imageSrc: "http://img.b2bpic.net/free-photo/natural-jojoba-oil-composition_23-2149047764.jpg?_wi=1",
        },
        {
          id: "4",
          name: "Gentle Foam Cleanser",
          price: "$35",
          imageSrc: "http://img.b2bpic.net/free-photo/cosmetic-product-flowers_23-2149270041.jpg?_wi=1",
        },
        {
          id: "5",
          name: "Calming Eye Cream",
          price: "$40",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-elegant-beauty-selfcare-treatment_23-2149238337.jpg",
        },
        {
          id: "6",
          name: "Night Renewal Cream",
          price: "$50",
          imageSrc: "http://img.b2bpic.net/free-photo/skin-regeneration-product-still-life_23-2151232248.jpg",
        },
      ]}
      title="The Lumière Collection"
      description="Botanical-powered, ethically sourced, and dermatologist-tested."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split-description"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          date: "Jan 2024",
          title: "Glowing Results",
          quote: "My skin has never felt this soft and healthy.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/side-view-woman-with-albinism-posing-studio_23-2150535717.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/branch-near-rake-cosmetics_23-2147787970.jpg?_wi=2",
          imageAlt: "luxury skincare bottle minimalist photography",
        },
        {
          id: "2",
          name: "James Lee",
          date: "Feb 2024",
          title: "Life Changer",
          quote: "Finally found products that don't cause breakouts.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-woman-beauty-portrait_23-2149400943.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/ecofriendly-beauty-product_23-2150669121.jpg?_wi=2",
          imageAlt: "facial moisturizer cream luxury jar",
        },
        {
          id: "3",
          name: "Emma Wilson",
          date: "Mar 2024",
          title: "Absolute Luxury",
          quote: "The texture and fragrance are divine.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/side-view-man-with-white-flower_23-2149486776.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/serum-bottle-balanced-smooth-white-stones_9975-135599.jpg?_wi=2",
          imageAlt: "brightening vitamin c serum bottle",
        },
        {
          id: "4",
          name: "Daniel Kim",
          date: "Apr 2024",
          title: "Effective Clean Beauty",
          quote: "Clear, glowing skin in just two weeks.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/woman-wearing-makeup-with-thick-eyebrows_52683-119004.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/natural-jojoba-oil-composition_23-2149047764.jpg?_wi=2",
          imageAlt: "face oil dropper bottle luxury",
        },
        {
          id: "5",
          name: "Ava Thompson",
          date: "May 2024",
          title: "My Daily Routine",
          quote: "I cannot start my day without the moisturizer.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/beautiful-natural-young-woman-portrait_23-2148994713.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/cosmetic-product-flowers_23-2149270041.jpg?_wi=2",
          imageAlt: "face cleanser bottle minimalist design",
        },
      ]}
      title="Stories of Radiance"
      description="Discover how our community has transformed their skin journey."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get In Touch"
      description="Have questions about your skin? Our experts are here to help."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we assist you?",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/moisturizing-cream-rocks-bath-salts_23-2148366122.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Lumière"
      copyrightText="© 2025 Lumière Skincare. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
