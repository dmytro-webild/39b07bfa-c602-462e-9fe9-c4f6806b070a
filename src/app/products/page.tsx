"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import TestimonialCardTwo from "@/components/sections/testimonial/TestimonialCardTwo";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProductsPage() {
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

      {/* Full Product Collection */}
      <div id="products" data-section="products">
        <ProductCardThree
          title="Our Premium Collection"
          description="Handpicked jewelry pieces for every occasion - explore our complete range of luxury rings and necklaces"
          products={[
            {
              id: "ring-001",
              name: "Diamond Solitaire Ring",
              price: "$2,500",
              imageSrc: "http://img.b2bpic.net/free-photo/closeup-diamond-ring_53876-33672.jpg?_wi=2",
              imageAlt: "Diamond solitaire engagement ring",
            },
            {
              id: "ring-002",
              name: "Gold Emerald Ring",
              price: "$1,800",
              imageSrc: "http://img.b2bpic.net/free-photo/wedding-ring-plants-arrangement_23-2148966268.jpg?_wi=2",
              imageAlt: "18k gold ring with emerald stone",
            },
            {
              id: "ring-003",
              name: "Rose Gold Band",
              price: "$950",
              imageSrc: "http://img.b2bpic.net/free-photo/three-boxes-with-engagement-rings-stand-beige-table_8353-7350.jpg?_wi=2",
              imageAlt: "Rose gold wedding band",
            },
            {
              id: "necklace-001",
              name: "Pearl Pendant Necklace",
              price: "$1,200",
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-woman-holding-pink-muffin_329181-2132.jpg?_wi=2",
              imageAlt: "Elegant pearl pendant on gold chain",
            },
            {
              id: "necklace-002",
              name: "Diamond Cluster Necklace",
              price: "$3,200",
              imageSrc: "http://img.b2bpic.net/free-photo/wedding-glass-precious-gold-luxury-golden_1400-35.jpg?_wi=2",
              imageAlt: "Diamond cluster pendant necklace",
            },
            {
              id: "necklace-003",
              name: "Sapphire Gold Necklace",
              price: "$1,600",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-vintage-necklace-tarot-cards_23-2148229268.jpg?_wi=2",
              imageAlt: "Sapphire and gold necklace",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      {/* Category Highlights */}
      <div id="categories" data-section="categories">
        <FeatureCardTwentySix
          features={[
            {
              title: "Exquisite Rings",
              description: "Stunning engagement and cocktail rings crafted with precision and excellence",
              imageSrc: "http://img.b2bpic.net/free-photo/still-life-object_1122-1918.jpg?_wi=2",
              imageAlt: "Luxury ring collection",
              buttonIcon: ArrowRight,
              buttonHref: "/products",
            },
            {
              title: "Elegant Necklaces",
              description: "Sophisticated necklaces perfect for any occasion and personal style",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-female-talking-phone_23-2148360121.jpg?_wi=2",
              imageAlt: "Elegant necklace collection",
              buttonIcon: ArrowRight,
              buttonHref: "/products",
            },
            {
              title: "Custom Designs",
              description: "Personalized jewelry tailored to your unique vision and preferences",
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-jeweler-making-jewellery_23-2150931474.jpg?_wi=2",
              imageAlt: "Custom jewelry design",
              buttonIcon: ArrowRight,
              buttonHref: "/contact",
            },
          ]}
          title="Shop by Category"
          description="Explore our curated jewelry collections organized for easy browsing"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      {/* Customer Testimonials */}
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Customer Reviews"
          description="See why customers choose Syrian Store for luxury jewelry"
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              role: "Bride",
              testimonial: "Absolutely breathtaking engagement ring with exceptional craftsmanship and attention to detail.",
              imageSrc: "http://img.b2bpic.net/free-photo/sassy-blond-young-woman-stylish-luxury-silver-dress-winking-take-things-control-show-okay-no-problem-gesture-make-ok-sign-like-awesome-party-praise-excellent-effort-red-background_1258-307981.jpg?_wi=2",
              imageAlt: "Sarah Mitchell",
            },
            {
              id: "2",
              name: "James Chen",
              role: "Groom",
              testimonial: "Found the perfect anniversary piece with the help of their knowledgeable and friendly team.",
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-confident-stylish-hipster-lambersexual-model-sexy-modern-man-dressed-elegant-black-suit-fashion-male-posing-studio-dark-background_158538-21659.jpg?_wi=2",
              imageAlt: "James Chen",
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Jewelry Collector",
              testimonial: "Every masterpiece from Syrian Store is exceptional in quality, elegance, and service.",
              imageSrc: "http://img.b2bpic.net/free-photo/attractive-young-woman-with-blonde-hair-stylish-white-dress-sits-luxurious-sofa_132075-8134.jpg?_wi=2",
              imageAlt: "Emily Rodriguez",
            },
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
        />
      </div>

      {/* Footer */}
      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/view-luxurious-golden-ring-felt-jewelry-display_23-2150329667.jpg?_wi=2"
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