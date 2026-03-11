"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import Link from "next/link";
import { Mail } from "lucide-react";

export default function ContactPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Shop", id: "/products" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" },
  ];

  const footerColumns = [
    {
      title: "Shop",
      items: [
        { label: "Rings", href: "/products?category=rings" },
        { label: "Necklaces", href: "/products?category=necklaces" },
        { label: "Custom Designs", href: "/contact" },
        { label: "Sale", href: "/products?sort=sale" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Blog", href: "#blog" },
        { label: "Careers", href: "#careers" },
      ],
    },
    {
      title: "Support",
      items: [
        { label: "FAQ", href: "#faq" },
        { label: "Shipping Info", href: "#shipping" },
        { label: "Returns", href: "#returns" },
        { label: "Privacy Policy", href: "#privacy" },
      ],
    },
  ];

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
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Syrian Store"
          navItems={navItems}
          button={{
            text: "Shop Now",
            href: "/products",
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Get in Touch"
          ctaDescription="Have questions about our jewelry or interested in a custom design? Contact us today and let our experts assist you."
          ctaButton={{
            text: "Send Message",
            href: "#contact-form",
          }}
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

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/view-luxurious-golden-ring-felt-jewelry-display_23-2150329667.jpg?_wi=4"
          imageAlt="Luxury jewelry detail with gemstones gold"
          logoText="Syrian Store"
          copyrightText="© 2025 Syrian Store. All rights reserved."
          columns={footerColumns}
        />
      </div>
    </ThemeProvider>
  );
}