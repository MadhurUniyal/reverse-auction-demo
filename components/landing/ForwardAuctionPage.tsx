"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
  HeroCard,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowRight,
  Globe,
  Gavel,
  Megaphone,
  Shield,
  TrendingUp,
  Clock,
  Play,
  MapPin,
  Sparkles,
  Check,
  BarChart3,
  Users,
  LineChart,
  Layers,
  Settings,
  Lock,
  Cpu,
  Code,
  FileText,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ForwardAuctionHero } from "@/components/heroes/forward-auction-hero";

export function ForwardAuctionPage() {
  const [visibleStats, setVisibleStats] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const stats = [
    {
      icon: <Users className="h-6 w-6" />,
      number: "500+",
      label: "Enterprise Clients",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      number: "30%",
      label: "Avg. Revenue Increase",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      number: "24/7",
      label: "Dedicated Support",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      number: "99.99%",
      label: "Uptime Guarantee",
    },
  ];

  const platformFeatures = [
    {
      icon: <TrendingUp className="h-6 w-6 text-blue-600" />,
      title: "AI-Powered Bidding",
      description: "Intelligent bidding algorithms that maximize your ROI.",
    },
    {
      icon: <LineChart className="h-6 w-6 text-green-600" />,
      title: "Real-Time Analytics",
      description:
        "Comprehensive dashboards and reporting for data-driven decisions.",
    },
    {
      icon: <Layers className="h-6 w-6 text-purple-600" />,
      title: "Multi-Format Support",
      description: "Supports English, Dutch, Sealed Bid, and Reverse Auctions.",
    },
    {
      icon: <Lock className="h-6 w-6 text-orange-600" />,
      title: "Enterprise Security",
      description: "End-to-end encryption and multi-factor authentication.",
    },
    {
      icon: <Cpu className="h-6 w-6 text-red-600" />,
      title: "Scalable Infrastructure",
      description: "Handles millions of transactions with ease.",
    },
    {
      icon: <Settings className="h-6 w-6 text-gray-600" />,
      title: "Customizable Platform",
      description: "White-label options and API integrations.",
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-yellow-600" />,
      title: "Advanced Dashboards",
      description:
        "Visualize key performance metrics with rich, interactive charts.",
    },
    {
      icon: <FileText className="h-6 w-6 text-indigo-600" />,
      title: "Content Management System",
      description: "Easily manage pages, listings, and user-generated content.",
    },
    {
      icon: <Globe className="h-6 w-6 text-pink-600" />,
      title: "Private Branding & Custom Links",
      description:
        "Custom domains, branded emails, and user-specific landing pages.",
    },
  ];
  const platformBenefits = [
    {
      icon: <TrendingUp className="h-6 w-6 text-blue-600" />,
      title: "Increased Revenue",
      description:
        "Maximize your earnings with intelligent bidding and real-time insights.",
    },
    {
      icon: <Users className="h-6 w-6 text-green-600" />,
      title: "Improved Efficiency",
      description: "Automate key processes and reduce manual effort.",
    },
    {
      icon: <Shield className="h-6 w-6 text-purple-600" />,
      title: "Enhanced Security",
      description:
        "Protect your data and transactions with enterprise-grade security.",
    },
    {
      icon: <Globe className="h-6 w-6 text-orange-600" />,
      title: "Global Reach",
      description: "Expand your market and reach new customers worldwide.",
    },
    {
      icon: <Gavel className="h-6 w-6 text-red-600" />,
      title: "Competitive Auctions",
      description:
        "Drive higher bids with dynamic auction formats and real-time participation.",
    },
    {
      icon: <Megaphone className="h-6 w-6 text-cyan-600" />,
      title: "Marketing Support",
      description:
        "Boost visibility with integrated marketing tools and outreach strategies.",
    },
  ];

  const useCases = [
    {
      image: "/images/use-case-arts.webp",
      title: "Arts, Antiques & Collectibles",
      description:
        "Auction unique and rare pieces to a global audience of collectors.",
    },
    {
      image: "/images/use-case-real-estate.webp",
      title: "Real Estate & Property",
      description:
        "Sell residential, commercial, or land properties with transparent bidding.",
    },
    {
      image: "/images/use-case-automotive.webp",
      title: "Automotive & Vehicles",
      description:
        "Streamline sales of cars, trucks, fleets, and specialty vehicles.",
    },
    {
      image: "/images/use-case-construction.webp",
      title: "Construction & Industrial Equipment",
      description:
        "Auction heavy machinery, tools, and surplus equipment efficiently.",
    },
    {
      image: "/images/use-case-procurement.webp",
      title: "Procurement & B2B Reverse Auctions",
      description:
        "Reduce costs and optimize sourcing through competitive reverse auctions.",
    },
    {
      image: "/images/use-case-retail.webp",
      title: "Retail Liquidation & Excess Inventory",
      description:
        "Quickly offload overstock and returned goods across multiple categories.",
    },
    {
      image: "/images/use-case-government.webp",
      title: "Government & Municipal Surplus",
      description: "Dispose of public assets with transparency and compliance.",
    },
    {
      image: "/images/use-case-jewelry.webp",
      title: "Jewelry & Luxury Goods",
      description:
        "Sell high-value items like watches, gems, and designer goods securely.",
    },
    {
      image: "/images/use-case-tech.webp",
      title: "Technology & Electronics",
      description:
        "Liquidate IT assets, electronics, and gadgets with certified audits.",
    },
  ];

  const FloatingOrb = ({
    size,
    color,
    position,
    delay,
  }: {
    size: string;
    color: string;
    position: string;
    delay: number;
  }) => (
    <div
      className={`absolute ${position} ${size} ${color} rounded-full blur-xl animate-pulse`}
      style={{ animationDelay: `${delay}ms` }}
    />
  );

  const Floating3DShape = ({
    className,
    shape,
    size,
    color,
  }: {
    className: string;
    shape: string;
    size: number;
    color: string;
  }) => {
    const shapeStyle = {
      width: `${size}px`,
      height: `${size}px`,
      backgroundColor: color,
    };

    let shapeElement;
    switch (shape) {
      case "cube":
        shapeElement = <div className="cube" style={shapeStyle} />;
        break;
      case "sphere":
        shapeElement = <div className="sphere" style={shapeStyle} />;
        break;
      case "pyramid":
        shapeElement = (
          <div
            className="pyramid"
            style={{
              ...shapeStyle,
              width: 0,
              height: 0,
              borderLeft: `${size / 2}px solid transparent`,
              borderRight: `${size / 2}px solid transparent`,
              borderBottom: `${size}px solid ${color}`,
            }}
          />
        );
        break;
      default:
        shapeElement = <div style={shapeStyle} />;
    }

    return (
      <div
        className={`absolute ${className}`}
        style={{ transformStyle: "preserve-3d" }}
      >
        {shapeElement}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0D1117]">
      {/* Hero Section - Enhanced with 3D elements */}
      <section
        id="hero"
        className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50
         dark:from-[#0D1117] dark:via-[#131920] dark:to-[#0D1117]
         text-gray-900 dark:text-[#FFFFFF] overflow-hidden min-h-screen flex items-center gradient-animate"
      >
        {/* Enhanced animated background elements */}
        <div className="absolute inset-0 bg-grid-gray-900/[0.04] dark:bg-grid-white/[0.04] bg-[size:50px_50px]" />
        <div
          className="absolute inset-0 opacity-20 transition-all duration-300"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, 
            rgba(59, 130, 246, 0.1), transparent 40%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/30 dark:from-[#0D1117]/30 to-transparent" />
        {/* Enhanced floating elements with 3D shapes */}
        <FloatingOrb
          size="w-20 h-20"
          color="bg-blue-200/40 dark:bg-blue-900/20"
          position="top-20 left-10"
          delay={0}
        />
        <FloatingOrb
          size="w-32 h-32"
          color="bg-cyan-200/40 dark:bg-cyan-900/20"
          position="top-40 right-20"
          delay={1000}
        />
        <FloatingOrb
          size="w-24 h-24"
          color="bg-purple-200/40 dark:bg-purple-900/20"
          position="bottom-20 left-20"
          delay={2000}
        />

        {/* 3D Floating Shapes */}
        <Floating3DShape
          className="top-32 right-32 animate-rotate-slow"
          shape="cube"
          size={40}
          color="rgba(59, 130, 246, 0.15)"
        />
        <Floating3DShape
          className="bottom-32 right-16 animate-float-reverse"
          shape="sphere"
          size={60}
          color="rgba(168, 85, 247, 0.15)"
        />
        <Floating3DShape
          className="top-1/2 left-16 animate-bounce-gentle"
          shape="pyramid"
          size={50}
          color="rgba(34, 197, 94, 0.15)"
        />

        <div className="relative z-10 w-full animate-slide-in-up">
          <ForwardAuctionHero />
        </div>
      </section>

      {/* Platform Overview Section */}

      {/* Auction Types Section */}

      {/* Enhanced Stats Section with 3D effects */}

      {/* Enhanced CTA Section */}
    </div>
  );
}
