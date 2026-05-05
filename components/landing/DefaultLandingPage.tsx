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
  ClipboardList,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function DefaultLandingPage() {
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
        className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-[#0D1117] dark:via-[#131920] dark:to-[#0D1117] text-gray-900 dark:text-[#FFFFFF] overflow-hidden min-h-screen flex items-center gradient-animate"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-grid-gray-900/[0.04] dark:bg-grid-white/[0.04] bg-[size:50px_50px]" />
        <div
          className="absolute inset-0 opacity-20 transition-all duration-300"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59,130,246,0.1), transparent 40%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/30 dark:from-[#0D1117]/30 to-transparent" />

        {/* Floating Elements */}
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

        <Floating3DShape
          className="top-32 right-32 animate-rotate-slow"
          shape="cube"
          size={40}
          color="rgba(59,130,246,0.15)"
        />
        <Floating3DShape
          className="bottom-32 right-16 animate-float-reverse"
          shape="sphere"
          size={60}
          color="rgba(168,85,247,0.15)"
        />
        <Floating3DShape
          className="top-1/2 left-16 animate-bounce-gentle"
          shape="pyramid"
          size={50}
          color="rgba(34,197,94,0.15)"
        />

        <div className="relative container mx-auto px-4 py-20 pt-[60px]">
          <div className="max-w-[1200px] mx-auto">
            {/* Header */}
            <div className="text-center space-y-5 mb-16 pt-10">
              <Badge className="bg-blue-100 dark:bg-blue-900/30 text-[#3B82F6] border border-blue-200 dark:border-blue-800/50 inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Powering auction intelligence since 2005
              </Badge>

              <h1 className="text-[80px] xl:text-[80px] 2xl:text-[80px] font-bold leading-tight text-gray-900 dark:text-[#FFFFFF] pt-4">
                Briskon Auction Demo Center
              </h1>

              <p className="text-lg md:text-xl text-black dark:text-[#A0AEC0] leading-relaxed max-w-4xl mx-auto">
              Briskon Auction is a powerful, modular auction and procurement platform engineered to deliver intelligent bidding, real-time market visibility and secure transactions at scale.
              </p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Forward Auction */}
              <Link
                href="https://forwardauction.briskon.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-full"
              >
                <HeroCard className="relative h-full bg-[#ffffff] dark:bg-[#1C252E] text-gray-900 dark:text-[#FFFFFF] pb-10 border-0 dark:border dark:border-[#2D3748] shadow-md ring-[#323DB9]/30 hover:shadow-xl hover:bg-[#323DB9] dark:hover:bg-[#323DB9] hover:text-white dark:hover:text-[#FFFFFF] transition-all duration-300 hover:-translate-y-3 overflow-hidden group">
                  <CardHeader className="space-y-6 flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-[#323DB9] rounded-[7px] flex items-center justify-center group-hover:bg-[#4ADE80]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 14 20"
                        className="h-8 w-8 fill-white group-hover:fill-[#323DB9]"
                      >
                        <path d="M8,0l6,6-1.4,1.43-4.6-4.6L3.4,7.43l-1.4-1.43L8,0ZM0,18h4c.83,0,1.54-.29,2.13-.88s.88-1.29.88-2.13v-6.18s-3.6,3.6-3.6,3.6l-1.4-1.43,6-6,6,6-1.4,1.43-3.6-3.6v6.18c0,1.38-.49,2.56-1.46,3.54s-2.15,1.46-3.54,1.46H0v-2Z" />
                      </svg>
                    </div>
                    <CardTitle className="text-2xl font-bold">
                      Forward
                      <br />
                      Auction
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-8">
                    <div className="flex flex-col items-start gap-3 min-h-[60px] justify-center text-center w-full">
                      <div className="flex flex-wrap justify-center mx-auto gap-2 pb-8">
                        {["English", "Silent", "Sealed Bid"].map((p) => (
                          <span
                            key={p}
                            className="px-3 py-1 text-xs bg-white text-black dark:bg-[#000000] dark:text-[#A0AEC0] dark:border dark:border-[#2D3748] rounded-full group-hover:bg-white/20 group-hover:text-white group-hover:border-transparent transition-colors"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="w-10 h-px bg-[#323DB9]/30 dark:bg-[#2D3748] mx-auto group-hover:bg-white/30 transition-colors" />
                    <ul className="space-y-2 text-sm text-left dark:text-[#A0AEC0] group-hover:text-white transition-colors">
                      {[
                        "Car and Auto auction",
                        "Real Estate auction",
                        "Art & Antique auction",
                        "Watches & Jewelry auction",
                        "Other auctions",
                      ].map((item) => (
                        <li key={item} className="flex gap-2">
                          <Check className="mt-[3px] h-4 w-4 shrink-0 text-green-600 dark:text-[#4ADE80] group-hover:text-white transition-colors" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </HeroCard>
              </Link>
              {/* Reverse Auction */}
              <Link
                href="https://reverseauction.briskon.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-full"
              >
                <HeroCard className="relative h-full bg-[#ffffff] dark:bg-[#1C252E] text-gray-900 dark:text-[#FFFFFF] pb-10 border-0 dark:border dark:border-[#2D3748] shadow-md hover:shadow-xl hover:bg-[#323DB9] dark:hover:bg-[#323DB9] hover:text-white dark:hover:text-[#FFFFFF] transition-all duration-300 hover:-translate-y-2 overflow-hidden group">
                  <CardHeader className="space-y-6 flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-[#323DB9] rounded-[7px] flex items-center justify-center group-hover:bg-[#4ADE80]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 14 20"
                        className="h-8 w-8 fill-white group-hover:fill-[#323DB9]"
                      >
                        <path d="M2,14l1.4-1.43,4.6,4.6,4.6-4.6,1.4,1.43-6,6-6-6ZM0,0h4c1.38,0,2.56.49,3.54,1.46s1.46,2.15,1.46,3.54v6.18l3.6-3.6,1.4,1.43-6,6-6-6,1.4-1.43,3.6,3.6v-6.18c0-.83-.29-1.54-.88-2.13s-1.29-.88-2.13-.88H0V0Z" />
                      </svg>
                    </div>
                    <CardTitle className="text-2xl font-bold">
                      Reverse
                      <br />
                      Auction
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-8">
                    <div className="flex flex-col items-start gap-3 min-h-[60px] justify-center text-center w-full">
                      <div className="flex flex-wrap justify-center mx-auto gap-2">
                        {["English Reverse", "Sealed Bid", "Silent"].map(
                          (p) => (
                            <span
                              key={p}
                              className="px-3 py-1 text-xs bg-white text-black dark:bg-[#000000] dark:text-[#A0AEC0] dark:border dark:border-[#2D3748] rounded-full group-hover:bg-white/20 group-hover:text-white group-hover:border-transparent transition-colors"
                            >
                              {p}
                            </span>
                          ),
                        )}
                      </div>
                    </div>

                    <div className="w-10 h-px bg-[#323DB9]/30 dark:bg-[#2D3748] mx-auto group-hover:bg-white/30 transition-colors" />

                    <ul className="space-y-2 text-sm text-left dark:text-[#A0AEC0] group-hover:text-white transition-colors">
                      {[
                        "Enterprise & Strategic procurement",
                        "Raw materials & Vendor sourcing",
                        "Cost reduction & Compliance-led auctions",
                      ].map((item) => (
                        <li key={item} className="flex gap-2 items-start">
                          <Check className="mt-[3px] h-4 w-4 shrink-0 text-green-600 dark:text-[#4ADE80] group-hover:text-white transition-colors" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </HeroCard>
              </Link>
              {/* Auction Marketplace */}
              <Link
                href="https://auction.briskon.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-full"
              >
                <HeroCard className="relative h-full bg-[#ffffff] dark:bg-[#1C252E] text-gray-900 dark:text-[#FFFFFF] pb-10 border-0 dark:border dark:border-[#2D3748] shadow-md hover:shadow-xl hover:bg-[#323DB9] dark:hover:bg-[#323DB9] hover:text-white dark:hover:text-[#FFFFFF] transition-all duration-300 hover:-translate-y-2 overflow-hidden group">
                  <CardHeader className="space-y-6 flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-[#323DB9] rounded-[7px] flex items-center justify-center group-hover:bg-[#4ADE80]">
                      <Globe className="h-8 w-8 text-white group-hover:text-[#323DB9]" />
                    </div>
                    <CardTitle className="text-2xl font-bold">
                      Auction
                      <br />
                      Marketplace
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-8">
                    <div className="flex flex-col items-start gap-3 min-h-[60px] justify-center text-center w-full">
                      <div className="flex flex-wrap justify-center mx-auto gap-2">
                        {["Multi-Seller", "Multi-Buyer"].map((p) => (
                          <span
                            key={p}
                            className="px-3 py-1 text-xs bg-white text-black dark:bg-[#000000] dark:text-[#A0AEC0] dark:border dark:border-[#2D3748] rounded-full group-hover:bg-white/20 group-hover:text-white group-hover:border-transparent transition-colors"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap justify-center mx-auto gap-2">
                        {["Instant Buy", "Multi-Format"].map((p) => (
                          <span
                            key={p}
                            className="px-3 py-1 text-xs bg-white text-black dark:bg-[#000000] dark:text-[#A0AEC0] dark:border dark:border-[#2D3748] rounded-full group-hover:bg-white/20 group-hover:text-white group-hover:border-transparent transition-colors"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="w-10 h-px bg-[#323DB9]/30 dark:bg-[#2D3748] mx-auto group-hover:bg-white/30 transition-colors" />

                    <ul className="space-y-2 text-sm text-left dark:text-[#A0AEC0] group-hover:text-white transition-colors">
                      {[
                        "Public & Private auction marketplaces",
                        "Category-based asset trading",
                        "High-volume buyer competition",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-[3px] h-4 w-4 shrink-0 text-green-600 dark:text-[#4ADE80] group-hover:text-white transition-colors" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </HeroCard>
              </Link>
              {/* Enterprise Procurement Suite */}
              <Link
                href="https://procurement-reverse.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="h-full"
              >
                <HeroCard className="relative h-full bg-[#ffffff] dark:bg-[#1C252E] text-gray-900 dark:text-[#FFFFFF] pb-10 border-0 dark:border dark:border-[#2D3748] shadow-md hover:shadow-xl hover:bg-[#323DB9] dark:hover:bg-[#323DB9] hover:text-white dark:hover:text-[#FFFFFF] transition-all duration-300 hover:-translate-y-2 overflow-hidden group">
                  <CardHeader className="space-y-6 flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-[#323DB9] rounded-[7px] flex items-center justify-center group-hover:bg-[#4ADE80]">
                      <ClipboardList className="h-8 w-8 text-white group-hover:text-[#323DB9]" />
                    </div>
                    <CardTitle className="text-2xl font-bold">
                      Enterprise
                      <br />
                      Procurement Suite
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-8">
                    <div className="flex flex-col items-start gap-3 min-h-[60px] justify-center text-center w-full">
                      <div className="flex flex-wrap justify-center mx-auto gap-2">
                        {["Requisitions", "RFQ", "Reverse"].map((p) => (
                          <span
                            key={p}
                            className="px-3 py-1 text-xs bg-white text-black dark:bg-[#000000] dark:text-[#A0AEC0] dark:border dark:border-[#2D3748] rounded-full group-hover:bg-white/20 group-hover:text-white group-hover:border-transparent transition-colors"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap justify-center mx-auto gap-2">
                        {["Suppliers", "Budgeting", "PO"].map((p) => (
                          <span
                            key={p}
                            className="px-3 py-1 text-xs bg-white text-black dark:bg-[#000000] dark:text-[#A0AEC0] dark:border dark:border-[#2D3748] rounded-full group-hover:bg-white/20 group-hover:text-white group-hover:border-transparent transition-colors"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="w-10 h-px bg-[#323DB9]/30 dark:bg-[#2D3748] mx-auto group-hover:bg-white/30 transition-colors" />

                    <ul className="space-y-2 text-sm text-left dark:text-[#A0AEC0] group-hover:text-white transition-colors">
                      {[
                        "Enterprise procurement & Sourcing",
                        "Vendor negotiation & Rate discovery",
                        "Compliance driven buying decisions",
                      ].map((item) => (
                        <li key={item} className="flex gap-2 items-start">
                          <Check className="mt-[3px] h-4 w-4 shrink-0 text-green-600 dark:text-[#4ADE80] group-hover:text-white transition-colors" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </HeroCard>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section
        id="platform-overview"
        className="relative py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50 dark:from-[#0D1117] dark:via-[#131920] dark:to-[#0D1117] overflow-hidden"
      >
        {/* subtle grid */}
        <div className="absolute inset-0 bg-grid-gray-900/[0.025] dark:bg-grid-white/[0.025] bg-[size:32px_32px]" />
      </section>
    </div>
  );
}
