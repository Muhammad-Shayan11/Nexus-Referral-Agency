import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Maximize2, Banknote, Clock, Zap, Camera, ArrowRight, Eye } from "lucide-react";
import residenceImage from "@/assets/property-residence.jpg";
import towerImage from "@/assets/property-tower.jpg";
import commercialImage from "@/assets/property-commercial.jpg";
import heroImage from "@/assets/nexus-hero.jpg";
import interiorImage from "@/assets/social-interior.jpg";
import siteImage from "@/assets/social-site.jpg";
import readyActual1 from "@/assets/ready-actual-1.jpg";
import readyActual2 from "@/assets/ready-actual-2.jpg";

import towerCornerView from "@/assets/tower-corner-view.jpg";
import towerFrontView from "@/assets/tower-front-view.jpg";
import towerLowAngle from "@/assets/tower-low-angle.jpg";
import towerBackView from "@/assets/tower-back-view.jpg";

import planThumbA from "@/assets/plan-thumb-type-a.jpg";
import planThumbB from "@/assets/plan-thumb-type-b.jpg";
import planThumbB1 from "@/assets/plan-thumb-type-b1.jpg";

import slideA from "@/assets/slide-type-a.jpg";
import slideB from "@/assets/slide-type-b.jpg";
import slideB1 from "@/assets/slide-type-b1.jpg";

import apt1Plan from "@/assets/apt1-plan.jpg";
import apt2Plan from "@/assets/apt2-plan.jpg";
import apt3Plan from "@/assets/apt3-plan.jpg";
import apt4Plan from "@/assets/apt4-plan.jpg";
import apt5Plan from "@/assets/apt5-plan.jpg";
import apt6Plan from "@/assets/apt6-plan.jpg";
import typicalFloorPlan from "@/assets/typical-floor-plan.jpg";
import readyFloorPlan from "@/assets/ready-floor-plan.jpg";

import launchTypeA from "@/assets/launch-type-a.jpg";
import launchTypeB from "@/assets/launch-type-b.jpg";
import launchGroundPlan from "@/assets/launch-ground-plan.jpg";
import launchFloorPlan from "@/assets/launch-floor-plan.jpg";

import { FloorPlanDrawer } from "./FloorPlanDrawer";
import { FloorPlanLightbox } from "./FloorPlanLightbox";
import { CONTACT_CONFIG } from "@/constants/contact";

function WhatsAppIcon({ size = 15, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.477-.15-.678.15-.201.301-.778.978-.954 1.179-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.896-.799-1.501-1.786-1.677-2.087-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.201-.301.301-.502.101-.201.05-.377-.025-.527-.075-.15-.678-1.634-.929-2.237-.244-.588-.493-.508-.678-.517-.176-.009-.377-.009-.578-.009s-.527.075-.803.377c-.276.301-1.054 1.029-1.054 2.509s1.079 2.91 1.23 3.111c.15.201 2.123 3.242 5.143 4.548.718.31 1.279.496 1.716.635.722.23 1.378.197 1.898.12.579-.087 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.076-.126-.277-.201-.578-.351zM12.04 2C6.51 2 2.024 6.486 2.024 12.016c0 1.984.582 3.84 1.589 5.414L2 22l4.735-1.554a9.96 9.96 0 0 0 5.305 1.516c5.53 0 10.016-4.486 10.016-10.016C22.056 6.486 17.57 2 12.04 2zm0 18.283c-1.636 0-3.155-.47-4.444-1.282l-.319-.202-3.307 1.085 1.096-3.226-.208-.33a8.17 8.17 0 0 1-1.258-4.312c0-4.542 3.695-8.237 8.24-8.237 4.545 0 8.24 3.695 8.24 8.237 0 4.542-3.695 8.229-8.24 8.229z" />
    </svg>
  );
}

const properties = [
  {
    id: "Premium-apartments",
    name: "Premium Apartments",
    filterCategory: "apartments",
    badge: "Ready to Move · Possession in 2 Months",
    badgeType: "ready", // green
    drawerBadge: "READY TO MOVE",
    drawerSubtitle: "Gulistan-e-Jauhar, Karachi · Possession in 2 Months",
    location: "Gulistan-e-Jauhar, Karachi",
    description:
      "4 & 5-room Premium units, 1,120 – 1,600 sq.ft, structurally complete and nearing handover. A 6,500 sq.ft ground-floor commercial space is also available — ideal for a bank, showroom or mart.",
    specs: [
      { icon: Home, label: "4 & 5 Rooms" },
      { icon: Maximize2, label: "1,120–1,600 Sq.Ft" },
      { icon: Banknote, label: "Start From Rs. 1.68 Crore", isPrice: true },
    ],
    features: [
      "10% Cash Discount",
      "2 High-Speed Lifts",
      "Standby Generator & Power Backup",
      "Fire safety System",
      "Rooftop Garden",
      "Double Basement Parking",
      "Kids Play Area",
      "Gym",
      "24/7 Security",
      "6,500 Sq.Ft Ground Floor Shop",
    ],
    drawerAmenities: ["Standby Generator & Power Backup", "Double BasementParking", "Gym", "2 High-Speed Lifts", "24/7 Security", "Standby Generator"],
    photosCount: 3,
    image: residenceImage,
    photos: [
      {
        type: "ARCHITECTURAL VIEW",
        title: "Front Facade & Showroom Entrance",
        area: "Gulistan-e-Jauhar, Karachi",
        image: residenceImage,
      },
      {
        type: "ON-SITE PHOTO",
        title: "Actual Building Exterior & Entrance Elevation",
        area: "Ready for Possession",
        image: readyActual1,
      },
      {
        type: "FRONT FACADE",
        title: "Actual Building Front Architectural View",
        area: "Finishing Work Complete",
        image: readyActual2,
      },
    ],
    units: [
      {
        name: "Typical Floor Plan",
        rooms: "Floor Layout",
        area: "200' Road & 10' Street",
        thumbnail: readyFloorPlan,
        slideIndex: 0,
      },
      {
        name: "Type A",
        rooms: "5 Rooms",
        area: "1,600 Sq.Ft",
        thumbnail: planThumbA,
        slideIndex: 1,
      },
      {
        name: "Type B",
        rooms: "4 Rooms",
        area: "1,180 Sq.Ft",
        thumbnail: planThumbB,
        slideIndex: 2,
      },
      {
        name: "Type B1",
        rooms: "4 Rooms",
        area: "1,120 Sq.Ft",
        thumbnail: planThumbB1,
        slideIndex: 3,
      },
      {
        name: "Ground Floor Commercial",
        area: "6,500 Sq.Ft",
        isCommercial: true,
        suitableFor: "Bank / Showroom / Mart",
      },
    ],
    slides: [
      {
        type: "FLOOR PLAN",
        title: "Typical Floor Plan - 200' Road & 10' Street",
        area: "Master Floor Layout",
        image: readyFloorPlan,
      },
      {
        type: "TYPE-A",
        title: "5 Rooms Apartment",
        area: "Area: 1,600 sq.ft",
        image: slideA,
      },
      {
        type: "TYPE-B",
        title: "4 Rooms Apartment",
        area: "Area: 1,180 sq.ft",
        image: slideB,
      },
      {
        type: "TYPE-B1",
        title: "4 Rooms Apartment",
        area: "Area: 1,120 sq.ft",
        image: slideB1,
      },
    ],
  },
  {
    id: "premium-apartments",
    name: "Premium Apartments",
    filterCategory: "apartments",
    badge: "Structure Complete · 2-Year Easy Installment Plan",
    badgeType: "construction", // blue
    drawerBadge: "Structure Complete",
    drawerSubtitle: "Gulistan-e-Jauhar, Karachi · 2-Year Easy Installment Plan",
    location: "Gulistan-e-Jauhar, Karachi",
    description:
      "4 & 5-room units, 1,179 – 1,693 sq.ft, with staged construction payments spread over 24 months. Ground floor is reserved for commercial retail/showroom space.",
    specs: [
      { icon: Clock, label: "24-Month Plan" },
      { icon: Maximize2, label: "1,179–1,693 Sq.Ft" },
      { icon: Banknote, label: "Start From Rs. 1.89 Crore", isPrice: true },
    ],
    features: [
      "Staged Payments",
      "24/7 Backup Power",
      "Ground Floor Showroom",
    ],
    drawerAmenities: ["Staged Payments", "24/7 Backup Power", "Ground Floor Showroom", "Lifts", "Security"],
    photosCount: 5,
    image: towerCornerView,
    photos: [
      {
        type: "CORNER PERSPECTIVE",
        title: "Modern Commercial & Residential Tower Elevation",
        area: "150' Wide Main Road View",
        image: towerCornerView,
      },
      {
        type: "MAIN FRONT FACADE",
        title: "Front View with Ground Floor Showrooms & Outlets",
        area: "Gulistan-e-Jauhar, Karachi",
        image: towerFrontView,
      },
      {
        type: "DUSK ILLUMINATION",
        title: "Night Sky Elevation with Commercial Lighting",
        area: "High Footfall Commercial Zone",
        image: towerImage,
      },
      {
        type: "SKYWARD ELEVATION",
        title: "Architectural Balcony & Floor Structure View",
        area: "Grey Structure Ready",
        image: towerLowAngle,
      },
      {
        type: "BACK VIEW",
        title: "Rear Architectural View & Ventilation Elevation",
        area: "3-Side Open Concept",
        image: towerBackView,
      },
    ],
    units: [
      {
        name: "Typical Floor Plan",
        rooms: "Floor Layout",
        area: "150' Wide Road",
        thumbnail: typicalFloorPlan,
        slideIndex: 0,
      },
      {
        name: "Apartment 1",
        rooms: "5 Rooms",
        area: "1,693 Sq.Ft",
        thumbnail: apt1Plan,
        slideIndex: 1,
      },
      {
        name: "Apartment 2",
        rooms: "5 Rooms",
        area: "1,640 Sq.Ft",
        thumbnail: apt2Plan,
        slideIndex: 2,
      },
      {
        name: "Apartment 3",
        rooms: "4 Rooms",
        area: "1,214 Sq.Ft",
        thumbnail: apt3Plan,
        slideIndex: 3,
      },
      {
        name: "Apartment 4",
        rooms: "4 Rooms",
        area: "1,395 Sq.Ft",
        thumbnail: apt4Plan,
        slideIndex: 4,
      },
      {
        name: "Apartment 5",
        rooms: "4 Rooms",
        area: "1,179 Sq.Ft",
        thumbnail: apt5Plan,
        slideIndex: 5,
      },
      {
        name: "Apartment 6",
        rooms: "4 Rooms",
        area: "1,250 Sq.Ft",
        thumbnail: apt6Plan,
        slideIndex: 6,
      },
      {
        name: "Ground Floor Retail",
        area: "5,000 Sq.Ft",
        isCommercial: true,
        suitableFor: "Bank / Corporate Showroom",
      },
    ],
    slides: [
      {
        type: "FLOOR PLAN",
        title: "Typical Floor Plan - 150' Wide Road",
        area: "Master Floor Layout",
        image: typicalFloorPlan,
      },
      {
        type: "APARTMENT 1",
        title: "5 Rooms Luxury Unit",
        area: "Area: 1,693 sq.ft",
        image: apt1Plan,
      },
      {
        type: "APARTMENT 2",
        title: "5 Rooms Luxury Unit",
        area: "Area: 1,640 sq.ft",
        image: apt2Plan,
      },
      {
        type: "APARTMENT 3",
        title: "4 Rooms Executive Unit",
        area: "Area: 1,214 sq.ft",
        image: apt3Plan,
      },
      {
        type: "APARTMENT 4",
        title: "4 Rooms Executive Unit",
        area: "Area: 1,395 sq.ft",
        image: apt4Plan,
      },
      {
        type: "APARTMENT 5",
        title: "4 Rooms Executive Unit",
        area: "Area: 1,179 sq.ft",
        image: apt5Plan,
      },
      {
        type: "APARTMENT 6",
        title: "4 Rooms Executive Unit",
        area: "Area: 1,250 sq.ft",
        image: apt6Plan,
      },
    ],
  },
  {
    id: "apartments-mobile-shops",
    name: "Apartments & Mobile Market Shops",
    filterCategory: "Commercial",
    badge: "New Launch · Booking Open",
    badgeType: "launch", // orange
    drawerBadge: "NEW LAUNCH",
    drawerSubtitle: "Gulistan-e-Jauhar, Karachi · High Footfall Commercial Zone",
    location: "Gulistan-e-Jauhar, Karachi",
    description:
      "Mixed-use tower — compact ground-floor shops (mobile market style, not large showrooms) with 4 & 5-room apartments above, 962 – 1,200 sq.ft.",
    specs: [
      { icon: Maximize2, label: "962–1,200 Sq.Ft" },
      { icon: Banknote, label: "Apts Start from Rs. 1.75 Crore", isPrice: true },
      { icon: Zap, label: "Small Shops Start from Rs. 80 Lakh", isSpecial: true },
    ],
    features: [
      "24/7 Generator & CCTV",
      "Fire Safety System",
      "Mobile Market Shops",
    ],
    drawerAmenities: ["24/7 Generator & CCTV", "Fire Safety System", "Mobile Market Shops", "Lifts"],
    photosCount: 2,
    image: commercialImage,
    photos: [
      {
        type: "COMMERCIAL FACADE",
        title: "Retail & Residential Tower View",
        area: "Gulistan-e-Jauhar, Karachi",
        image: commercialImage,
      },
      {
        type: "COMMERCIAL ZONE",
        title: "Active High-Footfall Mobile Market Location",
        area: "Street View & Accessibility",
        image: siteImage,
      },
    ],
    units: [
      {
        name: "1st to 5th Floor Plan",
        rooms: "Floor Layout",
        area: "Type A & Type B",
        thumbnail: launchFloorPlan,
        slideIndex: 0,
      },
      {
        name: "Ground Floor Shops Plan",
        rooms: "G-1 to G-30",
        area: "40' Wide Road",
        thumbnail: launchGroundPlan,
        slideIndex: 1,
      },
      {
        name: "Type A",
        rooms: "5 Rooms",
        area: "1,200 Sq.Ft",
        thumbnail: launchTypeA,
        slideIndex: 2,
      },
      {
        name: "Type B",
        rooms: "4 Rooms",
        area: "962 Sq.Ft",
        thumbnail: launchTypeB,
        slideIndex: 3,
      },
      {
        name: "Ground Floor Shops",
        area: "120–350 Sq.Ft",
        isCommercial: true,
        suitableFor: "Mobile Market / Retail Outlets",
      },
    ],
    slides: [
      {
        type: "FLOOR PLAN",
        title: "1st to 5th Typical Floor Plan",
        area: "Type A (1,200 sq.ft) & Type B (962 sq.ft)",
        image: launchFloorPlan,
      },
      {
        type: "GROUND FLOOR",
        title: "Ground Floor Shops Plan (G-1 to G-30)",
        area: "40'-0\" Wide Road · Entrance & Lift Lobby",
        image: launchGroundPlan,
      },
      {
        type: "TYPE-A",
        title: "5 Rooms Apartment",
        area: "Area: 1,200 sq.ft",
        image: launchTypeA,
      },
      {
        type: "TYPE-B",
        title: "4 Rooms Apartment",
        area: "Area: 962 sq.ft",
        image: launchTypeB,
      },
    ],
  },
];

export function FeaturedProperties({ filter }) {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxSlideIndex, setLightboxSlideIndex] = useState(0);
  const [lightboxMode, setLightboxMode] = useState("floorplan"); // "floorplan" or "photos"

  const normalizedFilter = filter.trim().toLowerCase();
  const visibleProperties =
    normalizedFilter === "all"
      ? properties
      : properties.filter(
          (p) => p.filterCategory.toLowerCase() === normalizedFilter
        );

  const handleOpenDrawer = (property) => {
    setSelectedProperty(property);
    setIsDrawerOpen(true);
  };

  const handleOpenLightbox = (slideIndex = 0, property = null, mode = "floorplan") => {
    if (property) setSelectedProperty(property);
    setLightboxMode(mode);
    setLightboxSlideIndex(slideIndex);
    setIsLightboxOpen(true);
  };

  const handleWhatsAppAction = (property, intent = "details") => {
    const intentText =
      intent === "photos"
        ? `I would like to view the photos and video tour`
        : `I would like to view the Floor Plan & Details`;
    const message = `Hello Nexus Referral Agency, ${intentText} for *${property.name}* in ${property.location} (${property.badge}). Please share current pricing and payment plan.`;
    const waUrl = CONTACT_CONFIG.createWhatsAppLink(message);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="properties" className="section property-section">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <p className="eyebrow">
            Curated inventory · 01
            {filter !== "All" ? ` · ${filter} (${visibleProperties.length})` : ""}
          </p>
          <h2>
            Featured<br />properties
          </h2>
        </div>
        <p>
          Selected opportunities drawn from the agency’s current portfolio directly — no guesswork. Click any property to inspect unit floor plans, dimensions, and live inventory status.
        </p>
      </motion.div>

      <div className="property-grid">
        <AnimatePresence mode="popLayout">
          {visibleProperties.map((property, index) => (
            <motion.article
              className="property-card"
              key={property.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
            >
              {/* 1. Property Image with floating Status Badge & Hover Overlay */}
              <div
                className="property-image"
                onClick={() => handleOpenDrawer(property)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={property.image}
                  width={800}
                  height={1000}
                  loading="lazy"
                  alt={`${property.name} in ${property.location}`}
                />

                {/* Status Pill Badge with glowing dot */}
                <div
                  className={`status-pill ${
                    property.badgeType?.toLowerCase().includes("ready")
                      ? "badge-ready"
                      : property.badgeType?.toLowerCase().includes("launch")
                      ? "badge-launch"
                      : "badge-construction"
                  }`}
                >
                  <span className="status-dot" />
                  <span>{property.badge}</span>
                </div>

                {/* Hover overlay hint */}
                <div className="property-image-hover-hint">
                  <Eye size={16} />
                  <span>Click to Explore Floor Plans & Units</span>
                </div>
              </div>

              {/* 2. Property Body Details */}
              <div className="property-card-body">
                <span className="property-location-tag">{property.location}</span>
                <h3
                  className="property-title clickable"
                  onClick={() => handleOpenDrawer(property)}
                >
                  {property.name}
                </h3>
                <p className="property-description">{property.description}</p>

                {/* 3. Specs Row */}
                <div className="property-specs-grid">
                  {property.specs.map((spec, sIdx) => {
                    const Icon = spec.icon;
                    return (
                      <div
                        key={sIdx}
                        className={`spec-item ${spec.isPrice ? "is-price" : ""} ${spec.isSpecial ? "is-special" : ""
                          }`}
                      >
                        <Icon size={14} className="spec-icon" />
                        <span>{spec.label}</span>
                      </div>
                    );
                  })}
                </div>

                {/* 4. Feature Pills */}
                <div className="property-feature-pills">
                  {property.features.map((feat, fIdx) => (
                    <span key={fIdx} className="feature-pill">
                      {feat}
                    </span>
                  ))}
                </div>

                {/* 5. View Floor Plan & Details Button -> Opens Floor Plan Drawer */}
                <button
                  type="button"
                  className="floor-plan-link"
                  onClick={() => handleOpenDrawer(property)}
                >
                  <span>View Floor Plan & Details</span>
                  <ArrowRight size={14} />
                </button>

                {/* 6. Action Button: View Photos / Direct Lightbox */}
                <button
                  type="button"
                  className="btn-view-photos"
                  onClick={() => handleOpenLightbox(0, property, "photos")}
                >
                  <Camera size={14} />
                  <span>View Photos ({property.photos?.length || property.photosCount})</span>
                  <WhatsAppIcon size={14} className="btn-wa-icon" />
                </button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Interactive Floor Plan Drawer (Image 1 interface) */}
      <FloorPlanDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        property={selectedProperty}
        onOpenLightbox={(slideIdx) => {
          handleOpenLightbox(slideIdx, selectedProperty, "floorplan");
        }}
      />

      {/* Interactive Floor Plan Lightbox (Image 2 interface) */}
      <FloorPlanLightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        slides={
          lightboxMode === "photos"
            ? (selectedProperty?.photos || properties[0].photos || [])
            : (selectedProperty?.slides || properties[0].slides || [])
        }
        mode={lightboxMode}
        currentIndex={lightboxSlideIndex}
        setCurrentIndex={setLightboxSlideIndex}
        propertyName={selectedProperty?.name || "Luxury Apartments"}
      />
    </section>
  );
}
