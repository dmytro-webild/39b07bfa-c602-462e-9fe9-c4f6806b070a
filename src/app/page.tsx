"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import MediaAbout from "@/components/sections/about/MediaAbout";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import TestimonialCardTwo from "@/components/sections/testimonial/TestimonialCardTwo";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import Link from "next/link";
import { Sparkles, ArrowRight, Mail, Quote } from "lucide-react";

export default function HomePage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="compact"
      sizing="largeSizeMediumTitles"
      background="none"
      cardStyle="glass-depth"
      primaryButtonStyle="flat"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="bold"
    >
      {/* Navbar */}
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Syrian Store"
          navItems={[
            { name: "Home", id: "/" },
            { name: "Shop", id: "/products" },
            { name: "About", id: "/about" },
            { name: "Contact", id: "/contact" },
          ]}
          button={{ text: "Shop Now", href: "/products" }}
          animateOnLoad={true}
        />
      </div>

      {/* Hero Section */}
      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Timeless Elegance in Every Piece"
          description="Discover our exquisite collection of handcrafted rings and necklaces, each designed to celebrate life's most precious moments with luxury and grace."
          background={{ variant: "glowing-orb" }}
          kpis={[
            { value: "500+", label: "Jewelry Pieces" },
            { value: "99.9%", label: "Customer Satisfaction" },
            { value: "20+", label: "Years of Expertise" },
          ]}
          enableKpiAnimation={true}
          tag="Luxury Jewelry Collection"
          tagIcon={Sparkles}
          buttons={[
            { text: "Explore Collection", href: "/products" },
            { text: "Learn More", href: "/about" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/elegant-wedding-rings_1157-18930.jpg"
          imageAlt="Beautiful luxury jewelry collection"
          mediaAnimation="slide-up"
        />
      </div>

      {/* Featured Collections */}
      <div id="featured" data-section="featured">
        <FeatureCardTwentySix
          features={[
            {
              title: "Exquisite Rings",
              description: "Stunning engagement and cocktail rings crafted with precision",
              imageSrc: "http://img.b2bpic.net/free-photo/still-life-object_1122-1918.jpg?_wi=1",
              imageAlt: "Luxury ring collection",
              buttonIcon: ArrowRight,
              buttonHref: "/products",
            },
            {
              title: "Elegant Necklaces",
              description: "Sophisticated necklaces that complement any occasion",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-female-talking-phone_23-2148360121.jpg?_wi=1",
              imageAlt: "Elegant necklace collection",
              buttonIcon: ArrowRight,
              buttonHref: "/products",
            },
            {
              title: "Custom Designs",
              description: "Personalized jewelry tailored to your unique vision",
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-jeweler-making-jewellery_23-2150931474.jpg?_wi=1",
              imageAlt: "Custom jewelry design",
              buttonIcon: ArrowRight,
              buttonHref: "/contact",
            },
            {
              title: "Certified Quality",
              description: "All pieces authenticated with premium materials",
              imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-male-holding-charm-necklace-with-silver-pendant-black-cord_181624-20034.jpg?_wi=1",
              imageAlt: "Certified jewelry with authentication",
              buttonIcon: ArrowRight,
              buttonHref: "/about",
            },
          ]}
          title="Our Collections"
          description="Browse our curated selection of luxury jewelry pieces"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      {/* About Section */}
      <div id="about" data-section="about">
        <MediaAbout
          title="Crafted with Passion, Worn with Pride"
          description="For over two decades, Syrian Store has been synonymous with luxury jewelry. Each piece is meticulously crafted by master artisans using only the finest materials, ensuring that every ring and necklace tells a story of elegance and timeless beauty."
          tag="About Syrian Store"
          buttons={[{ text: "View All Products", href: "/products" }]}
          imageSrc="http://img.b2bpic.net/free-photo/jewelry-maker-working-alone-atelier_23-2149025953.jpg?_wi=1"
          imageAlt="Master artisans crafting jewelry"
          useInvertedBackground={true}
        />
      </div>

      {/* Premium Products Section */}
      <div id="products" data-section="products">
        <ProductCardThree
          title="Our Premium Collection"
          description="Handpicked jewelry pieces for every occasion"
          products={[
            {
              id: "ring-001",
              name: "Diamond Solitaire Ring",
              price: "$2,500",
              imageSrc: "http://img.b2bpic.net/free-photo/closeup-diamond-ring_53876-33672.jpg?_wi=1",
              imageAlt: "Diamond solitaire engagement ring",
            },
            {
              id: "ring-002",
              name: "Gold Emerald Ring",
              price: "$1,800",
              imageSrc: "http://img.b2bpic.net/free-photo/wedding-ring-plants-arrangement_23-2148966268.jpg?_wi=1",
              imageAlt: "18k gold ring with emerald stone",
            },
            {
              id: "ring-003",
              name: "Rose Gold Band",
              price: "$950",
              imageSrc: "http://img.b2bpic.net/free-photo/three-boxes-with-engagement-rings-stand-beige-table_8353-7350.jpg?_wi=1",
              imageAlt: "Rose gold wedding band",
            },
            {
              id: "necklace-001",
              name: "Pearl Pendant Necklace",
              price: "$1,200",
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-woman-holding-pink-muffin_329181-2132.jpg?_wi=1",
              imageAlt: "Elegant pearl pendant on gold chain",
            },
            {
              id: "necklace-002",
              name: "Diamond Cluster Necklace",
              price: "$3,200",
              imageSrc: "http://img.b2bpic.net/free-photo/wedding-glass-precious-gold-luxury-golden_1400-35.jpg?_wi=1",
              imageAlt: "Diamond cluster pendant necklace",
            },
            {
              id: "necklace-003",
              name: "Sapphire Gold Necklace",
              price: "$1,600",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-vintage-necklace-tarot-cards_23-2148229268.jpg?_wi=1",
              imageAlt: "Sapphire and gold necklace",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      {/* Testimonials Section */}
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Stories from Our Customers"
          description="Hear what our valued clients have to say about their jewelry experience"
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              role: "Bride",
              testimonial: "The engagement ring I received from Syrian Store is absolutely breathtaking. The craftsmanship and attention to detail made this the most special moment of my life even more memorable.",
              imageSrc: "http://img.b2bpic.net/free-photo/sassy-blond-young-woman-stylish-luxury-silver-dress-winking-take-things-control-show-okay-no-problem-gesture-make-ok-sign-like-awesome-party-praise-excellent-effort-red-background_1258-307981.jpg?_wi=1",
              imageAlt: "Sarah Mitchell",
            },
            {
              id: "2",
              name: "James Chen",
              role: "Groom",
              testimonial: "I was looking for something truly unique for my wife's anniversary. The team at Syrian Store helped me find the perfect piece that exceeded all expectations.",
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-confident-stylish-hipster-lambersexual-model-sexy-modern-man-dressed-elegant-black-suit-fashion-male-posing-studio-dark-background_158538-21659.jpg?_wi=1",
              imageAlt: "James Chen",
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Jewelry Collector",
              testimonial: "Every piece I've purchased from Syrian Store is a masterpiece. The quality and elegance are unmatched, and the customer service is exceptional.",
              imageSrc: "http://img.b2bpic.net/free-photo/attractive-young-woman-with-blonde-hair-stylish-white-dress-sits-luxurious-sofa_132075-8134.jpg?_wi=1",
              imageAlt: "Emily Rodriguez",
            },
            {
              id: "4",
              name: "David Kim",
              role: "Jewelry Enthusiast",
              testimonial: "The custom necklace I designed with their artisans is truly one-of-a-kind. Worth every penny and cherished for a lifetime.",
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-with-shopping-bag-concept_23-2148674177.jpg?_wi=1",
              imageAlt: "David Kim",
            },
            {
              id: "5",
              name: "Sophia Laurent",
              role: "Luxury Fashion Influencer",
              testimonial: "Syrian Store represents the pinnacle of luxury jewelry. Their designs are timeless, elegant, and absolutely worth the investment.",
              imageSrc: "http://img.b2bpic.net/free-photo/young-girl-posing-while-touching-her-hair_1153-1956.jpg?_wi=1",
              imageAlt: "Sophia Laurent",
            },
            {
              id: "6",
              name: "Michael Torres",
              role: "Engagement Ring Customer",
              testimonial: "The diamond ring I purchased has been the subject of countless compliments. The brilliance and cut are simply extraordinary.",
              imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-groom-smiling-holding-bridal-bouquet_176420-1138.jpg?_wi=1",
              imageAlt: "Michael Torres",
            },
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
        />
      </div>

      {/* Contact & FAQ Section */}
      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Get in Touch"
          ctaDescription="Have questions about our jewelry or interested in a custom design? Contact us today and let our experts assist you."
          ctaButton={{ text: "Send Message", href: "#contact-form" }}
          ctaIcon={Mail}
          faqs={[
            {
              id: "faq-1",
              title: "What payment methods do you accept?",
              content: "We accept all major credit cards, bank transfers, and secure payment platforms. We also offer flexible payment plans for purchases over $2,000.",
            },
            {
              id: "faq-2",
              title: "Do you offer custom design services?",
              content: "Yes! We offer bespoke jewelry design services. Contact our team to discuss your vision, and our master artisans will bring it to life with premium materials and exceptional craftsmanship.",
            },
            {
              id: "faq-3",
              title: "What is your return and warranty policy?",
              content: "All pieces come with a 30-day return policy and lifetime warranty on craftsmanship. We stand behind every piece we create.",
            },
            {
              id: "faq-4",
              title: "How long does shipping take?",
              content: "Domestic orders typically ship within 3-5 business days. International shipping is available and takes 7-14 business days depending on destination.",
            },
            {
              id: "faq-5",
              title: "Are your materials certified?",
              content: "All gold pieces are certified authentic, and all gemstones include certification of authenticity and quality. We use only genuine, premium materials.",
            },
          ]}
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      {/* Footer */}
      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/view-luxurious-golden-ring-felt-jewelry-display_23-2150329667.jpg?_wi=1"
          imageAlt="Luxurious jewelry detail"
          logoText="Syrian Store"
          copyrightText="© 2025 Syrian Store. All rights reserved."
          columns={[
            {
              title: "Shop",
              items: [
                { label: "Rings", href: "/products" },
                { label: "Necklaces", href: "/products" },
                { label: "Custom Designs", href: "/contact" },
                { label: "Sale", href: "/products" },
              ],
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Blog", href: "/" },
                { label: "Careers", href: "/" },
              ],
            },
            {
              title: "Support",
              items: [
                { label: "FAQ", href: "/" },
                { label: "Shipping Info", href: "/" },
                { label: "Returns", href: "/" },
                { label: "Privacy Policy", href: "/" },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}