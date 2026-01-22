import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MapPin, Phone, Clock, Instagram, Facebook, Scissors, Sparkles, Star, ChevronRight, ChevronLeft, Quote, MessageCircle } from 'lucide-react';

import Navbar from './components/Navbar';
import Button from './components/Button';
import SectionHeading from './components/SectionHeading';
import { ServiceItem } from './types';

// ============================================================================
// 🖼️ IMAGE CONFIGURATION AREA
// ============================================================================
// To use your own images:
// 1. Upload your image to a hosting service (like Imgur, AWS S3, or your own server).
// 2. Get the "Direct Link" to the image (it should end in .jpg, .png, or .webp).
// 3. Paste the URL inside the quotes below, replacing the existing Unsplash link.
// ============================================================================

const BRAND_IMAGES = {
  hero: {
    // 1. MAIN BACKGROUND: The large image behind the "Artistry in Motion" text.
    // Recommended size: 1920x1080px or larger.
    background: "https://i.postimg.cc/5NQg44Qy/BG.jpg", 
    
    // 2. HERO FEATURE: The arched image floating on the right side.
    // Recommended orientation: Portrait (Vertical).
    feature: "https://i.postimg.cc/h4MdmHTc/gallery_2.png"
  },
  philosophy: {
    // 3. PHILOSOPHY TOP: The top image in the overlapping grid.
    detail: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=800",
    
    // 4. PHILOSOPHY BOTTOM: The bottom image in the overlapping grid.
    interior: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800"
  },
  gallery: {
    // 5. GALLERY GRID: Replace these 8 links for the lookbook section.
    img1: 'https://i.postimg.cc/y6nZRw9w/gallery_1.jpg',
    img2: 'https://i.postimg.cc/h4MdmHTc/gallery_2.png',
    img3: 'https://i.postimg.cc/sfKhWtSb/gallery_3.jpg',
    img4: 'https://i.postimg.cc/BZNKFdHs/gallery_4.png',
    img5: 'https://i.postimg.cc/5N0FSnqZ/gallery_5.jpg',
    img6: 'https://i.postimg.cc/sDXZ4w9b/gallery_6.jpg',
    img7: 'https://i.postimg.cc/5N0FSnSM/gallery_7.jpg',
    img8: 'https://i.postimg.cc/FsRJVDVm/gallery_8.jpg'
  }
};

// Data Definitions
const MENS_SERVICE_CATEGORIES = [
  "Hair Cut & Beard", "Hair Wash & Styling", "Hair Colour", "Hair Spa", "Hair Treatment", 
  "Facial / Face Treatment", "Skin Treatment (D-Tan)", "Waxing", "Massage Services", 
  "Manicure & Pedicure", "Groom Services", "Eyebrow & Face Wax"
];

const WOMENS_SERVICE_CATEGORIES = [
  "Hair Cut & Styling", "Hair Wash & Blow Dry", "Hair Colour", "Hair Spa", "Hair Treatment", 
  "Facial & Skin Care", "Waxing & Threading", "Manicure & Pedicure", "Nail Studio", 
  "Massage Services", "D-Tan & Body Care", "Bridal & Makeup"
];

const MENS_SERVICES_DATA: Record<string, { title: string; description: string; price: string; duration: string }[]> = {
  "Hair Cut & Beard": [
    { title: "Hair Cut (Kids)", description: "Fun and friendly atmosphere", price: "₹300", duration: "30 min" },
    { title: "Hair Cut", description: "Customized cutting & styling", price: "₹600", duration: "45 min" },
    { title: "Beard Trimming", description: "Sharpens facial features", price: "₹250", duration: "45 min" },
    { title: "Head Shave", description: "Smooth, confident scalp", price: "₹400", duration: "45 min" },
    { title: "Trim Shave (Back)", description: "Precision trim & shave", price: "₹500", duration: "20 min" },
    { title: "Trim Shave (Front Chest)", description: "Neat groomed appearance", price: "₹500", duration: "20 min" },
    { title: "Regular Shaving", description: "Smooth clean appearance", price: "₹250", duration: "27 min" },
    { title: "Beard Colour", description: "Covers grey hairs", price: "₹550", duration: "40 min" },
    { title: "Hair Styling (Blow Dryer / Wax)", description: "Volume & shape crafted", price: "₹500", duration: "20 min" },
  ],
  "Hair Wash & Styling": [
    { title: "Premium Hair Wash", description: "Deep cleansing formula", price: "₹350", duration: "30 min" },
    { title: "Shampoo Wash", description: "Cleanses scalp thoroughly", price: "₹349", duration: "15 min" },
    { title: "Hair Wash", description: "Refreshing scalp cleanse", price: "₹250", duration: "15 min" },
  ],
  "Hair Colour": [
    { title: "Prelighting with Colour", description: "Prepares hair for colouring", price: "₹250", duration: "30 min" },
    { title: "Highlights (01 Strip)", description: "Defined sun-kissed accents", price: "₹150", duration: "20 min" },
    { title: "Global Hair Colour", description: "Full hair colouring", price: "₹1300", duration: "2 hrs" },
    { title: "Global Highlights", description: "Rich multi-tone highlights", price: "₹2500", duration: "3 hrs" },
    { title: "Global Pre-lightening", description: "Lightened base tone", price: "₹1400", duration: "3 hrs" },
    { title: "Bond Multiplier", description: "Protects hair during colouring", price: "₹1000", duration: "60 min" },
  ],
  "Hair Spa": [
    { title: "Schwarzkopf Spa (Shoulder)", description: "Luxury retreat for men", price: "₹800", duration: "45 min" },
    { title: "Nashi Spa", description: "Sleek refined grooming", price: "₹1000", duration: "45 min" },
    { title: "Moroccan Spa", description: "Authentic hammam spa", price: "₹1300", duration: "75 min" },
    { title: "Shea Spa", description: "Nourishing treatment", price: "₹1300", duration: "75 min" },
  ],
  "Hair Treatment": [
    { title: "Scalp Treatment", description: "Treats dryness & dandruff", price: "₹1600", duration: "45 min" },
    { title: "Fiberplex Treatment", description: "Fortifies hair fibres", price: "₹1500", duration: "45 min" },
    { title: "Botox Hair Treatment", description: "Deep conditioning repair", price: "₹3000", duration: "3 hrs" },
    { title: "Nanoplastia Treatment", description: "Smoothens & strengthens", price: "₹3500", duration: "90 min" },
    { title: "Hair Smoothening", description: "Silky sleek hair", price: "₹3000", duration: "3 hrs" },
  ],
  "Facial / Face Treatment": [
    { title: "Detan Regular", description: "Removes tan", price: "₹550", duration: "30 min" },
    { title: "Premium Facial (Chauv)", description: "Chiseled rugged charm", price: "₹3200", duration: "75 min" },
    { title: "Skeyndor Men Line Facial", description: "Refresh & nourish", price: "₹1499", duration: "60 min" },
    { title: "Eye Treatment", description: "Reduces puffiness", price: "₹1800", duration: "30 min" },
    { title: "Papaya & Marshmallow Facial", description: "Brightens skin", price: "₹3500", duration: "60 min" },
    { title: "Ginger & Walnut Facial", description: "Exfoliates gently", price: "₹3500", duration: "60 min" },
    { title: "Blanch", description: "Skin brightening", price: "₹3900", duration: "60 min" },
    { title: "Upendice", description: "Skin renewal", price: "₹3900", duration: "60 min" },
    { title: "Cure Mask", description: "Deep detox", price: "₹499", duration: "30 min" },
    { title: "Skin Filter Algae Mask", description: "Purifies skin", price: "₹800", duration: "45 min" },
    { title: "Intimaglow Facial", description: "Deep cleansing glow", price: "₹1500", duration: "75 min" },
    { title: "Body Facial", description: "Full body rejuvenation", price: "₹6500", duration: "2 hrs" },
    { title: "Save & Date Facial", description: "Deep hydration", price: "₹4300", duration: "75 min" },
    { title: "Face Cleanup Special", description: "Intensive cleansing", price: "₹2800", duration: "75 min" },
    { title: "Face & Neck", description: "Cleansing & moisturizing", price: "₹300", duration: "30 min" },
    { title: "Face & Neck D-Tan", description: "Lightens tan", price: "₹550", duration: "30 min" },
  ],
  "Skin Treatment (D-Tan)": [
    { title: "Underarms D-Tan", description: "Brightening treatment", price: "₹250", duration: "20 min" },
    { title: "Full Hand D-Tan", description: "Tan removal for hands", price: "₹400", duration: "30 min" },
    { title: "Half Arms D-Tan", description: "Targeted tan removal", price: "₹600", duration: "30 min" },
    { title: "Full Leg D-Tan", description: "Tan removal for legs", price: "₹1150", duration: "45 min" },
    { title: "Half Leg D-Tan", description: "Targeted tan removal", price: "₹750", duration: "30 min" },
    { title: "Full Front D-Tan", description: "Torso brightening", price: "₹800", duration: "30 min" },
    { title: "Half Front D-Tan", description: "Upper torso brightening", price: "₹600", duration: "30 min" },
    { title: "Full Back D-Tan", description: "Back skin brightening", price: "₹800", duration: "30 min" },
    { title: "Half Back D-Tan", description: "Upper back brightening", price: "₹600", duration: "30 min" },
    { title: "Back of Feet D-Tan", description: "Foot care", price: "₹300", duration: "20 min" },
    { title: "Full Body D-Tan", description: "Complete skin renewal", price: "₹3500", duration: "1 hr" },
  ],
  "Waxing": [
    { title: "Full Hand Rica Wax", description: "Smooth skin finish", price: "₹400", duration: "20 min" },
    { title: "Half Hand Rica Wax", description: "Lower arm waxing", price: "₹250", duration: "30 min" },
    { title: "Underarms Wax", description: "Clean and smooth", price: "₹400", duration: "20 min" },
    { title: "Full Leg Rica Wax", description: "Complete leg waxing", price: "₹600", duration: "20 min" },
    { title: "Half Leg Rica Wax", description: "Lower leg waxing", price: "₹450", duration: "30 min" },
    { title: "Full Front Rica Wax", description: "Chest & stomach", price: "₹400", duration: "20 min" },
    { title: "Full Back Rica Wax", description: "Back hair removal", price: "₹400", duration: "20 min" },
    { title: "Full Body Rica Wax", description: "Complete body waxing", price: "₹2500", duration: "90 min" },
    { title: "Classic Roll-On", description: "Standard cartridge wax", price: "₹1000", duration: "45 min" },
    { title: "Classic 1+1 Roll-On", description: "Value pack", price: "₹1600", duration: "45 min" },
    { title: "Premium Roll-On", description: "Enhanced wax formula", price: "₹1200", duration: "45 min" },
    { title: "Premium 1+1 Roll-On", description: "Premium value pack", price: "₹1800", duration: "45 min" },
    { title: "Luxury Roll-On", description: "Sensitive skin formula", price: "₹1400", duration: "45 min" },
    { title: "Luxury 1+1 Roll-On", description: "Luxury value pack", price: "₹2000", duration: "45 min" },
  ],
  "Massage Services": [
    { title: "Back Massage", description: "Relieves tension", price: "₹900", duration: "45 min" },
    { title: "Head Massage with Wash", description: "Relaxing scalp therapy", price: "₹700", duration: "30 min" },
    { title: "Moroccan Head Massage with Wash", description: "Deep relaxation", price: "₹1000", duration: "50 min" },
  ],
  "Manicure & Pedicure": [
    { title: "Manicure (AVL Express)", description: "Quick nail care", price: "₹800", duration: "30 min" },
    { title: "Classic Manicure", description: "Standard nail grooming", price: "₹1600", duration: "45 min" },
    { title: "Basic Pedicure", description: "Essential foot care", price: "₹1000", duration: "45 min" },
    { title: "Bombini Pedicure", description: "Soothing foot treatment", price: "₹1800", duration: "30 min" },
    { title: "Foot Massage", description: "Relaxes tired feet", price: "₹700", duration: "30 min" },
    { title: "Luxury Pedicalm Glyco Manicure", description: "Exfoliating hand care", price: "₹2200", duration: "75 min" },
    { title: "Luxury Pedicalm Glyco Pedicure", description: "Exfoliating foot care", price: "₹2500", duration: "75 min" },
    { title: "Luxury Pedicalm Hydra Manicure", description: "Hydrating hand care", price: "₹1800", duration: "45 min" },
    { title: "Luxury Pedicalm Hydra Pedicure", description: "Hydrating foot care", price: "₹2100", duration: "45 min" },
  ],
  "Groom Services": [
    { title: "Groom Makeup", description: "Perfect for the big day", price: "₹5000", duration: "2 hrs" },
    { title: "Advance Makeup", description: "High definition look", price: "₹8000", duration: "3 hrs" },
  ],
  "Eyebrow & Face Wax": [
    { title: "Eyebrow Setup", description: "Grooming & shaping", price: "₹80", duration: "10 min" },
    { title: "Face Wax", description: "Smooth facial skin", price: "₹300", duration: "15 min" },
  ],
};

const WOMENS_SERVICES_DATA: Record<string, { title: string; description: string; price: string; duration: string }[]> = {
  "Hair Cut & Styling": [
    { title: "Regular Hair Cut", description: "Classic cut for a refined look", price: "₹800", duration: "45 min" },
    { title: "Basic Hair Cut", description: "Essential trim and shape", price: "₹800", duration: "60 min" },
    { title: "Fringe by Senior Stylist", description: "Expert face-framing fringe", price: "₹250", duration: "45 min" },
    { title: "Child Haircut", description: "Gentle styling for children", price: "₹400", duration: "45 min" },
    { title: "Blow Dry", description: "Voluminous, polished finish", price: "₹500", duration: "30 min" },
    { title: "Hair Ironing (Up to Shoulder)", description: "Sleek and straight styling", price: "₹600", duration: "30 min" },
    { title: "Hair Ironing (Below Shoulder)", description: "Smooth, long-lasting straightness", price: "₹800", duration: "45 min" },
    { title: "Hair Ironing (Up to Waist)", description: "Elegant straightening for long hair", price: "₹1000", duration: "50 min" },
  ],
  "Hair Wash & Blow Dry": [
    { title: "Hair Wash & Blast Dry", description: "Quick cleanse and dry", price: "₹900", duration: "45 min" },
    { title: "Regular Wash", description: "Refreshing scalp cleanse", price: "₹500", duration: "45 min" },
    { title: "Premium Wash", description: "Nourishing wash experience", price: "₹600", duration: "45 min" },
    { title: "Hair Wash with Blow Dry", description: "Complete cleanse and style", price: "₹1000", duration: "45 min" },
    { title: "Deep Conditioning 4-in-1 (Shoulder)", description: "Intense hydration and repair", price: "₹1000", duration: "60 min" },
    { title: "Deep Conditioning 4-in-1 (Below)", description: "Intense hydration and repair", price: "₹1200", duration: "60 min" },
    { title: "Deep Conditioning 4-in-1 (Waist)", description: "Intense hydration and repair", price: "₹1400", duration: "60 min" },
  ],
  "Hair Colour": [
    { title: "Global Colour (Up to Shoulder)", description: "Full coverage, rich vibrance", price: "₹3999", duration: "2 hrs" },
    { title: "Global Colour (Below Shoulder)", description: "Full coverage, rich vibrance", price: "₹5000", duration: "3 hrs" },
    { title: "Global Colour (Up to Waist)", description: "Full coverage, rich vibrance", price: "₹6000", duration: "3 hrs" },
    { title: "Highlights Balayage (Shoulder)", description: "Hand-painted natural depth", price: "₹4500", duration: "3 hrs" },
    { title: "Highlights Balayage (Waist)", description: "Hand-painted natural depth", price: "₹6500", duration: "4 hrs" },
    { title: "Highlights (01 Strip)", description: "A pop of accent color", price: "₹500", duration: "30 min" },
    { title: "Hair Touch Up", description: "Refresh your roots", price: "₹1800", duration: "45 min" },
    { title: "Pre-lightening (Pre Streak)", description: "Base lift for vibrant color", price: "₹350", duration: "30 min" },
    { title: "Pre-lightening (Up to Shoulder)", description: "Base lift for vibrant color", price: "₹1800", duration: "2 hrs" },
    { title: "Pre-lightening (Below Shoulder)", description: "Base lift for vibrant color", price: "₹2200", duration: "3 hrs" },
    { title: "Pre-lightening (Up to Waist)", description: "Base lift for vibrant color", price: "₹2800", duration: "4 hrs" },
  ],
  "Hair Spa": [
    { title: "Schwarzkopf Spa (Shoulder)", description: "Revitalizing hair therapy", price: "₹600", duration: "30 min" },
    { title: "Schwarzkopf Spa (Below)", description: "Revitalizing hair therapy", price: "₹800", duration: "30 min" },
    { title: "Schwarzkopf Spa (Waist)", description: "Revitalizing hair therapy", price: "₹1000", duration: "30 min" },
    { title: "Nashi Spa (Up to Shoulder)", description: "Organic, deep nourishment", price: "₹1000", duration: "35 min" },
    { title: "Nashi Spa (Below Shoulder)", description: "Organic, deep nourishment", price: "₹1200", duration: "35 min" },
    { title: "Nashi Spa (Up to Waist)", description: "Organic, deep nourishment", price: "₹1400", duration: "35 min" },
    { title: "Moroccan Ritual Spa (Shoulder)", description: "Luxurious Argan oil treatment", price: "₹2400", duration: "45 min" },
    { title: "Moroccan Ritual Spa (Below)", description: "Luxurious Argan oil treatment", price: "₹2800", duration: "75 min" },
    { title: "Moroccan Ritual Spa (Waist)", description: "Luxurious Argan oil treatment", price: "₹3200", duration: "75 min" },
  ],
  "Hair Treatment": [
    { title: "Fiber Clinic", description: "Customizable intense repair", price: "₹1800", duration: "90 min" },
    { title: "Fiber Clinic (Medium–Waist)", description: "Customizable intense repair", price: "₹2100", duration: "90 min" },
    { title: "Fiber Clinic (Below Waist)", description: "Customizable intense repair", price: "₹2400", duration: "90 min" },
    { title: "Olaplex (Up to Shoulder)", description: "Bond-building protection", price: "₹1000", duration: "45 min" },
    { title: "Olaplex (Below Shoulder)", description: "Bond-building protection", price: "₹1500", duration: "60 min" },
    { title: "Olaplex (Up to Waist)", description: "Bond-building protection", price: "₹2000", duration: "90 min" },
    { title: "Shea Butter (Up to Shoulder)", description: "Deep moisture restoration", price: "₹2400", duration: "60 min" },
    { title: "Shea Butter (Below Shoulder)", description: "Deep moisture restoration", price: "₹2600", duration: "60 min" },
    { title: "Shea Butter (Up to Waist)", description: "Deep moisture restoration", price: "₹2800", duration: "60 min" },
    { title: "Nanoplastia (Up to Shoulder)", description: "Smooth, frizz-free restoration", price: "₹8000", duration: "3 hrs" },
    { title: "Nanoplastia (Below Shoulder)", description: "Smooth, frizz-free restoration", price: "₹10000", duration: "3.5 hrs" },
    { title: "Nanoplastia (Up to Waist)", description: "Smooth, frizz-free restoration", price: "₹12000", duration: "4 hrs" },
    { title: "Botox Treatment (Shoulder)", description: "Anti-aging hair rejuvenation", price: "₹7000", duration: "3 hrs" },
    { title: "Botox Treatment (Below)", description: "Anti-aging hair rejuvenation", price: "₹9000", duration: "3 hrs" },
    { title: "Botox Treatment (Waist)", description: "Anti-aging hair rejuvenation", price: "₹11000", duration: "4 hrs" },
    { title: "Protein Nanoplastia", description: "Strengthening smooth finish", price: "₹8000+", duration: "Var" },
  ],
  "Facial & Skin Care": [
    { title: "Thalgo Hyalu-Procollagene", description: "Anti-aging collagen boost", price: "₹6500", duration: "90 min" },
    { title: "Thalgo Lumiere Marine", description: "Brightening marine treatment", price: "₹6999", duration: "90 min" },
    { title: "Thalgo Prodige Des Oceans", description: "Ultimate revitalizing ritual", price: "₹7500", duration: "90 min" },
    { title: "Thalgo Intensive Eye", description: "Revive tired eyes", price: "₹1800", duration: "30 min" },
    { title: "Clean Up (Kanpeki)", description: "Essential skin maintenance", price: "₹1500", duration: "30 min" },
    { title: "Thalgo Basic Purity", description: "Deep cleansing purity", price: "₹2800", duration: "75 min" },
    { title: "Thalgo Source Marine", description: "Hydration from the sea", price: "₹4999", duration: "90 min" },
    { title: "Thalgo Purete Marine", description: "Mattifying and balancing", price: "₹4999", duration: "60 min" },
    { title: "Thalgo Cold Marine", description: "Soothing for sensitive skin", price: "₹4999", duration: "60 min" },
    { title: "Skeyndor Algy Mask", description: "Mineral-rich hydration", price: "₹1499", duration: "45 min" },
    { title: "Skeyndor Aquatherm", description: "Calming spa water therapy", price: "₹4000", duration: "75 min" },
    { title: "Skeyndor Power C", description: "Vitamin C radiance boost", price: "₹4000", duration: "75 min" },
    { title: "Skeyndor Retinol", description: "Advanced skin renewal", price: "₹6000", duration: "75 min" },
    { title: "Skeyndor Luxurious", description: "The pinnacle of skin pampering", price: "₹7000", duration: "90 min" },
  ],
  "Waxing & Threading": [
    { title: "Eyebrow Setup", description: "Precision shaping", price: "₹80", duration: "10 min" },
    { title: "Eyebrow Threading", description: "Clean, precise hair removal", price: "₹150", duration: "15 min" },
    { title: "Neck Threading", description: "Clean, precise hair removal", price: "₹250", duration: "25 min" },
    { title: "Full Face Threading", description: "Complete facial hair removal", price: "₹300", duration: "15 min" },
    { title: "Waxing (Forehead/Chin)", description: "Targeted smooth skin", price: "₹200", duration: "10 min" },
    { title: "Full Face Wax", description: "Smooth, long-lasting results", price: "₹800", duration: "25 min" },
    { title: "Underarms Wax", description: "Clean and smooth", price: "₹250", duration: "25 min" },
    { title: "Full Hand Wax", description: "Silky smooth arms", price: "₹399", duration: "15 min" },
    { title: "Half Hand Wax", description: "Silky smooth arms", price: "₹250", duration: "10 min" },
    { title: "Full Leg Wax", description: "Silky smooth legs", price: "₹600", duration: "15 min" },
    { title: "Half Leg Wax", description: "Silky smooth legs", price: "₹450", duration: "15 min" },
    { title: "Bikini Wax", description: "Confident and clean", price: "₹550+", duration: "Var" },
  ],
  "Manicure & Pedicure": [
    { title: "Premium Manicure", description: "Essential nail care", price: "₹800", duration: "30 min" },
    { title: "Luxurious Manicure", description: "Pampering spa experience", price: "₹1600", duration: "60 min" },
    { title: "Luxury Manicure (Hydra)", description: "Hydrating therapy", price: "₹1800", duration: "40 min" },
    { title: "Premium Pedicure", description: "Essential foot care", price: "₹1000", duration: "30 min" },
    { title: "Luxurious Pedicure", description: "Pampering spa experience", price: "₹1800", duration: "60 min" },
    { title: "Pedicure (Hydra)", description: "Hydrating therapy", price: "₹2100", duration: "40 min" },
    { title: "Luxury Pedicalm Glyco Mani", description: "Exfoliating hand care", price: "₹2200", duration: "45 min" },
    { title: "Luxury Pedicalm Glyco Pedi", description: "Exfoliating foot care", price: "₹2500", duration: "60 min" },
  ],
  "Nail Studio": [
    { title: "Nail Paint", description: "Vibrant, classic color", price: "₹200", duration: "15 min" },
    { title: "Gel Polish", description: "Long-lasting shine", price: "₹800", duration: "15 min" },
    { title: "Acrylic Nails", description: "Durable extensions", price: "₹3000", duration: "30 min" },
    { title: "Acrygel Extensions", description: "Sculpted perfection", price: "₹3000", duration: "2 hrs" },
    { title: "Temporary Extension", description: "Quick length boost", price: "₹150/tip", duration: "Var" },
    { title: "Nail Art (Per Tip)", description: "Creative custom designs", price: "₹170+", duration: "Var" },
    { title: "Chrome / Cat Eye / Foil", description: "Trendy artistic effects", price: "₹150+", duration: "Var" },
    { title: "Gel Paint Removal", description: "Safe polish removal", price: "₹300", duration: "20 min" },
    { title: "Extension Removal", description: "Safe extension removal", price: "₹500", duration: "20 min" },
  ],
  "Massage Services": [
    { title: "Relaxing Head Massage", description: "Relieve stress and tension", price: "₹600", duration: "20 min" },
    { title: "Head Massage with Wash", description: "Complete scalp relaxation", price: "₹800", duration: "45 min" },
    { title: "Moroccan Head Massage", description: "Exotic, nourishing relief", price: "₹900", duration: "20 min" },
    { title: "Moroccan HM with Wash", description: "Exotic, nourishing relief", price: "1100", duration: "30 min" },
    { title: "Foot Reflexology", description: "Balance body and mind", price: "₹700", duration: "30 min" },
  ],
  "D-Tan & Body Care": [
    { title: "Underarms D-Tan", description: "Remove tan, reveal radiance", price: "₹250", duration: "30 min" },
    { title: "Full Hand D-Tan", description: "Remove tan, reveal radiance", price: "₹600", duration: "30 min" },
    { title: "Half Hand D-Tan", description: "Remove tan, reveal radiance", price: "₹600", duration: "30 min" },
    { title: "Full Leg D-Tan", description: "Remove tan, reveal radiance", price: "₹1150", duration: "30 min" },
    { title: "Half Leg D-Tan", description: "Remove tan, reveal radiance", price: "₹750", duration: "30 min" },
    { title: "Full Front D-Tan", description: "Remove tan, reveal radiance", price: "₹800", duration: "30 min" },
    { title: "Full Back D-Tan", description: "Remove tan, reveal radiance", price: "₹800", duration: "30 min" },
    { title: "Full Body D-Tan", description: "Complete skin renewal", price: "₹3500", duration: "60 min" },
    { title: "Mud Mask Half / Full", description: "Detoxifying skin treatment", price: "₹600+", duration: "Var" },
  ],
  "Bridal & Makeup": [
    { title: "Basic Makeup", description: "Flawless look for any event", price: "₹4000", duration: "4 hrs" },
    { title: "Classic Makeup", description: "Elegant, timeless beauty", price: "₹5000", duration: "2 hrs" },
    { title: "Premium Makeup", description: "High-definition perfection", price: "₹8000", duration: "3 hrs" },
    { title: "Engagement Makeup", description: "Specialized bridal artistry", price: "₹8000", duration: "2.5 hrs" },
    { title: "Mehndi Makeup", description: "Vibrant and festive", price: "₹8000", duration: "2.5 hrs" },
    { title: "Reception Bride", description: "Glamorous evening look", price: "₹10000", duration: "3 hrs" },
    { title: "Wedding Package", description: "Complete royal bridal look", price: "₹12000", duration: "3 hrs" },
    { title: "Haldi / Sangeet Bride", description: "Celebratory radiance", price: "₹8000", duration: "4 hrs" },
  ],
};

const TESTIMONIALS = [
  {
    name: "Smit Patel",
    text: "The entire team is exceptionally warm and welcoming, creating an atmosphere of pure serenity. Their artistry and skill are a true asset to the luxury grooming experience.",
    rating: 5
  },
  {
    name: "Riddhi Ghodasara",
    text: "Absolute perfection. The team is courteous and deeply committed to precision. Mr. Kashyap’s mastery in hair care is unmatched—I have never been anything but delighted.",
    rating: 5
  },
  {
    name: "Sakshi Gandhi",
    text: "An incredible sanctuary of style. My hair spa with Mr. Rakesh was a revelation of fabulosity and relaxation. I highly recommend this premium experience.",
    rating: 5
  },
  {
    name: "Shrey Bhatti",
    text: "True masters of their craft. From the moment I stepped in, the pride they take in their artistry was evident. Krunal’s expert suggestions for cut and color were truly inspired.",
    rating: 5
  },
  {
    name: "Priyanshi Patel",
    text: "The perfect blend of luxury and accessibility. The experienced staff and sophisticated ambience make every visit to Blades & Scissors a distinguished pleasure.",
    rating: 5
  }
];

// Updated Gallery items to use the centralized images
const GALLERY_ITEMS = [
  { id: 1, url: BRAND_IMAGES.gallery.img1, title: 'The Ambience', category: 'Interior', spanClass: 'md:col-span-2 md:row-span-2' },
  { id: 2, url: BRAND_IMAGES.gallery.img2, title: 'Precision Tools', category: 'Detail', spanClass: 'md:col-span-1 md:row-span-1' },
  { id: 3, url: BRAND_IMAGES.gallery.img3, title: 'Men\'s Grooming', category: 'Styling', spanClass: 'md:col-span-1 md:row-span-2' },
  { id: 4, url: BRAND_IMAGES.gallery.img4, title: 'Signature Colour', category: 'Results', spanClass: 'md:col-span-1 md:row-span-1' },
  { id: 5, url: BRAND_IMAGES.gallery.img5, title: 'Modern Luxury', category: 'Interior', spanClass: 'md:col-span-2 md:row-span-1' },
  { id: 6, url: BRAND_IMAGES.gallery.img6, title: 'Fashion Forward', category: 'Editorial', spanClass: 'md:col-span-1 md:row-span-1' },
  { id: 7, url: BRAND_IMAGES.gallery.img7, title: 'Urban Retreat', category: 'Detail', spanClass: 'md:col-span-1 md:row-span-1' },
  { id: 8, url: BRAND_IMAGES.gallery.img8, title: 'Mastery', category: 'Technique', spanClass: 'md:col-span-4 md:row-span-1' }
];

const App: React.FC = () => {
  const [activeGender, setActiveGender] = useState<'MEN' | 'WOMEN'>('MEN');
  const [activeCategory, setActiveCategory] = useState<string>(MENS_SERVICE_CATEGORIES[0]);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const [showLeftScroll, setShowLeftScroll] = useState(false);
  const [showRightScroll, setShowRightScroll] = useState(true);

  const chipsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [isPaused, testimonialIndex]);

  const handleBookAppointment = () => { window.open("https://calendly.com/manthanpatel0017/blades-scissors-salon-appointment", "_blank"); };
  const handleDirections = () => { window.open("https://maps.app.goo.gl/kTFfhnrrtRm4yx8C7", "_blank"); };

  const nextTestimonial = () => setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prevTestimonial = () => setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  // Optimized threshold for a balance of ease and stability
  const swipeConfidenceThreshold = 200;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const checkScrollButtons = () => {
      if (chipsContainerRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = chipsContainerRef.current;
          setShowLeftScroll(scrollLeft > 10);
          setShowRightScroll(scrollLeft < scrollWidth - clientWidth - 10);
      }
  };

  useEffect(() => {
      checkScrollButtons();
      window.addEventListener('resize', checkScrollButtons);
      return () => window.removeEventListener('resize', checkScrollButtons);
  }, [activeGender, activeCategory]);

  const handleGenderChange = (gender: 'MEN' | 'WOMEN') => {
    setActiveGender(gender);
    setActiveCategory(gender === 'MEN' ? MENS_SERVICE_CATEGORIES[0] : WOMENS_SERVICE_CATEGORIES[0]);
    chipsContainerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };
  
  const handleCategoryClick = (category: string, e: React.MouseEvent<HTMLButtonElement>) => {
    setActiveCategory(category);
    if (chipsContainerRef.current && e.currentTarget) {
        const container = chipsContainerRef.current;
        const target = e.currentTarget;
        const scrollLeft = target.offsetLeft - (container.offsetWidth / 2) + (target.offsetWidth / 2);
        container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    }
  };

  const currentCategories = activeGender === 'MEN' ? MENS_SERVICE_CATEGORIES : WOMENS_SERVICE_CATEGORIES;
  const currentServicesData = activeGender === 'MEN' ? MENS_SERVICES_DATA : WOMENS_SERVICES_DATA;

  return (
    <div className="bg-brand-dark min-h-screen text-brand-cream selection:bg-brand-gold selection:text-brand-dark overflow-x-hidden">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src={BRAND_IMAGES.hero.background} alt="Hero" className="w-full h-full object-cover opacity-80 img-warm scale-105 animate-[subtle-zoom_20s_infinite_alternate]"/>
            <div className="absolute inset-0 bg-gradient-to-r from-brand-tealDark/95 via-brand-tealDark/70 to-brand-tealDark/20 md:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/30 via-transparent to-brand-dark" />
          </div>
          <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-center md:justify-between h-full pt-20 md:pt-0">
            <div className="max-w-2xl text-left w-full mt-10 md:mt-0">
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-brand-cream mb-6 leading-[1.1]">
                Artistry <br /><span className="italic text-brand-gold font-light ml-2 sm:ml-12">in Motion</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }} className="max-w-md text-brand-cream/80 font-sans font-light mb-10 text-base md:text-lg leading-relaxed border-l-2 border-brand-teal pl-4">
                 A unisex grooming destination where precision meets luxury. Elevate your personal style in an atmosphere of refined elegance.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }} className="flex flex-col sm:flex-row gap-4">
                <Button onClick={handleBookAppointment}>Book Appointment</Button>
                <Button onClick={handleDirections} variant="outline">Get Directions</Button>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, delay: 0.5 }} className="hidden md:block relative mr-8">
              <div className="w-[280px] h-[380px] lg:w-[400px] lg:h-[500px] rounded-t-full border border-brand-gold/30 p-3">
                 <div className="w-full h-full rounded-t-full overflow-hidden relative shadow-2xl">
                    <img src={BRAND_IMAGES.hero.feature} className="w-full h-full object-cover img-warm" alt="Style" />
                 </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Philosophy */}
        <section id="philosophy" className="py-24 md:py-32 bg-brand-dark">
          <div className="container mx-auto px-6">
            <SectionHeading title="The <i class='text-brand-gold'>Philosophy</i>" subtitle="Who We Are" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-12">
              <div className="relative grid grid-cols-2 gap-3 order-2 lg:order-1">
                 <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-8">
                    <img src={BRAND_IMAGES.philosophy.detail} alt="Detail" className="w-full h-[200px] md:h-[300px] object-cover rounded-t-[30px] img-warm grayscale hover:grayscale-0 transition-all duration-700" />
                 </motion.div>
                 <motion.div initial={{ opacity: 0, y: -40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                    <img src={BRAND_IMAGES.philosophy.interior} alt="Interior" className="w-full h-[200px] md:h-[300px] object-cover rounded-b-[30px] img-warm grayscale hover:grayscale-0 transition-all duration-700" />
                 </motion.div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-gold w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center text-brand-dark z-10">
                    <Scissors size={24} className="md:w-8" />
                 </div>
              </div>
              <div className="text-left space-y-6 order-1 lg:order-2">
                <h3 className="font-serif text-3xl md:text-4xl text-brand-cream">Not just a salon. <br/>A <span className="italic text-brand-gold">sanctuary</span> for style.</h3>
                <p className="text-brand-cream/70 font-sans text-base leading-relaxed">At Blades & Scissors, we believe that grooming is a ritual. Our space is designed to transport you from the chaos of the city to a world of calm sophistication.</p>
                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-brand-gold/20">
                  <div><h4 className="font-serif text-brand-gold text-3xl">5+</h4><p className="text-[10px] uppercase text-brand-cream/50">Years</p></div>
                  <div><h4 className="font-serif text-brand-gold text-3xl">10k+</h4><p className="text-[10px] uppercase text-brand-cream/50">Clients</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-24 bg-brand-teal relative">
          <div className="container mx-auto px-6 relative z-10">
            <SectionHeading title="Signature <i class='italic'>Menu</i>" subtitle="Curated Services" align="left" />
            <div className="flex justify-center mb-12 border-b border-brand-gold/20">
              <div className="flex gap-16 relative">
                <button onClick={() => handleGenderChange('MEN')} className={`pb-4 font-serif transition-colors ${activeGender === 'MEN' ? 'text-brand-gold' : 'text-brand-cream/50'}`}>MEN</button>
                <button onClick={() => handleGenderChange('WOMEN')} className={`pb-4 font-serif transition-colors ${activeGender === 'WOMEN' ? 'text-brand-gold' : 'text-brand-cream/50'}`}>WOMEN</button>
              </div>
            </div>
            <div className="min-h-[600px]">
              <AnimatePresence mode="wait">
                <motion.div key={activeGender} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="relative group flex flex-col">
                    <div ref={chipsContainerRef} onScroll={checkScrollButtons} className="flex overflow-x-auto gap-4 pb-2 mb-2 scrollbar-hide md:flex-wrap md:justify-center snap-x snap-mandatory touch-pan-x" style={{ scrollBehavior: 'smooth' }}>
                      {currentCategories.map((category) => (
                        <button key={category} onClick={(e) => handleCategoryClick(category, e)} className={`whitespace-nowrap px-6 py-2 rounded-full border text-xs uppercase transition-all flex-shrink-0 snap-center ${activeCategory === category ? 'bg-brand-gold border-brand-gold text-brand-dark font-bold' : 'bg-transparent border-brand-gold/30 text-brand-cream/60'}`}>{category}</button>
                      ))}
                    </div>
                  </div>
                  {/* Swipe Hint - Visible only on mobile when scrolling is possible */}
                  <div className={`md:hidden flex justify-center mt-3 transition-opacity duration-500 ${showRightScroll ? 'opacity-100' : 'opacity-0'}`}>
                     <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold/60 flex items-center gap-1 animate-pulse">
                        Swipe for more <ChevronRight size={12} />
                     </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-10 mt-8">
                     {currentServicesData[activeCategory]?.map((service, index) => (
                       <div key={index} className="group border-b border-brand-gold/30 pb-6 hover:border-brand-gold transition-colors">
                         <div className="flex justify-between items-baseline mb-2">
                           <h3 className="text-xl font-serif text-brand-cream group-hover:text-brand-gold transition-colors">{service.title}</h3>
                           <span className="text-xs text-brand-gold/80">{service.price}</span>
                         </div>
                         <p className="text-brand-cream/60 text-sm leading-relaxed max-w-sm">{service.description}</p>
                       </div>
                     ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="py-24 bg-brand-dark overflow-hidden">
          <div className="container mx-auto px-6">
             <SectionHeading title="The <i class='italic text-brand-gold'>Lookbook</i>" subtitle="Visual Identity" align="right" />
             {/* Updated layout to Masonry using CSS Columns to preserve original image aspect ratios */}
             <div className="columns-1 md:columns-3 lg:columns-4 gap-4 space-y-4 mt-12">
                {GALLERY_ITEMS.map((item, index) => (
                  <motion.div 
                    key={item.id} 
                    initial={{ opacity: 0, y: 20 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    viewport={{ once: true }} 
                    transition={{ delay: index * 0.1 }}
                    className="relative group overflow-hidden rounded-sm break-inside-avoid"
                  >
                     {/* Removed fixed height and object-cover to allow natural size. Removed text overlays. */}
                     <img src={item.url} alt={item.title} className="w-full h-auto object-contain img-warm transition-transform duration-1000 group-hover:scale-105" />
                  </motion.div>
                ))}
             </div>
          </div>
        </section>

        {/* Testimonials - Instagram-Grade Swiper */}
        <section id="testimonials" className="py-24 md:py-32 bg-brand-dark relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <SectionHeading title="Client <i class='italic text-brand-gold'>Stories</i>" align="center" />
            
            <div className="relative max-w-4xl mx-auto mt-8">
              {/* Main Swiper Container */}
              <div 
                className="relative overflow-visible touch-pan-y cursor-grab active:cursor-grabbing"
              >
                <motion.div 
                   className="flex w-full items-stretch cursor-grab active:cursor-grabbing will-change-transform"
                   animate={{ x: `-${testimonialIndex * 100}%` }}
                   transition={{ 
                     type: "spring", 
                     stiffness: 100, // Reduced stiffness for smoother feel
                     damping: 20,    // Optimized damping
                     mass: 1
                   }}
                   drag="x"
                   dragConstraints={{ left: 0, right: 0 }}
                   dragElastic={1}
                   dragMomentum={false}
                   onDragStart={() => setIsPaused(true)}
                   onDragEnd={(e, { offset, velocity }) => {
                     setIsPaused(false);
                     const swipe = swipePower(offset.x, velocity.x);

                     // Easier swipe logic:
                     // 1. High velocity flick (power)
                     // 2. Dragged far enough (offset > 50px)
                     if (swipe < -swipeConfidenceThreshold || offset.x < -50) {
                       nextTestimonial();
                     } else if (swipe > swipeConfidenceThreshold || offset.x > 50) {
                       prevTestimonial();
                     }
                   }}
                >
                  {TESTIMONIALS.map((testimonial, idx) => (
                    <div key={idx} className="w-full flex-shrink-0 px-3 select-none flex h-auto">
                      <div className="w-full h-full bg-brand-tealDark/30 border border-brand-gold/10 p-8 md:p-12 flex flex-col items-center text-center rounded-sm min-h-[420px] md:min-h-[440px] shadow-xl relative group transition-all duration-300">
                        
                        <div className="mb-6 opacity-60">
                          <Quote size={32} className="text-brand-gold" />
                        </div>

                        {/* Stars */}
                        <div className="flex gap-1 mb-6">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} size={14} className="fill-brand-gold text-brand-gold" />
                          ))}
                        </div>

                        {/* Text - Centered with uniform flex growth */}
                        <div className="flex-grow flex items-center justify-center mb-8">
                            <p className="font-serif italic text-xl md:text-2xl text-brand-cream/90 leading-relaxed pointer-events-none">
                            "{testimonial.text}"
                            </p>
                        </div>

                        {/* Profile Info - Fixed layout */}
                        <div className="mt-auto flex flex-col items-center">
                          <div className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center mb-4">
                             <span className="text-brand-gold font-serif italic text-lg">
                               {testimonial.name.charAt(0)}
                             </span>
                          </div>
                          <h4 className="font-sans font-bold text-[10px] md:text-xs tracking-[0.2em] text-brand-gold uppercase mb-1">
                            {testimonial.name}
                          </h4>
                          <span className="text-[8px] tracking-[0.1em] uppercase text-brand-cream/30">Verified Experience</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Instagram-style Dots Indicator */}
              <div className="flex items-center justify-center gap-2 mt-10">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTestimonialIndex(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === testimonialIndex 
                        ? 'w-2 h-2 bg-brand-gold scale-125' 
                        : 'w-1.5 h-1.5 bg-brand-gold/15 hover:bg-brand-gold/40'
                    }`}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-brand-tealDark border-t border-brand-gold/10">
          <div className="container mx-auto px-6 text-center max-w-3xl">
               <Sparkles className="mx-auto text-brand-gold mb-8 opacity-80" size={32} />
               <h2 className="font-serif text-4xl md:text-7xl text-brand-cream mb-8 leading-tight">Your Chair <br/><span className="italic text-brand-gold">Awaits</span></h2>
               <Button onClick={handleBookAppointment} variant="primary">Secure Your Appointment</Button>
          </div>
        </section>

        {/* Footer */}
        <footer id="contact" className="bg-brand-dark pt-20 pb-12 border-t border-brand-gold/10">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
              
              {/* Left Column - Branding */}
              <div className="space-y-6 text-left items-start flex flex-col">
                 <h2 className="font-serif text-3xl text-brand-gold">Blades & Scissors</h2>
                 <p className="text-brand-cream/60 text-sm max-w-sm">Luxury grooming redefined in Ahmedabad. Technique, texture, and substance.</p>
                 <div className="flex gap-4">
                   <a href="https://www.instagram.com/_bladesnscissors_/" target="_blank" className="text-brand-gold hover:text-white transition-colors"><Instagram size={22} /></a>
                   <a href="https://www.facebook.com/share/1F7bnLg3iD/" target="_blank" className="text-brand-gold hover:text-white transition-colors"><Facebook size={22} /></a>
                 </div>
              </div>

              {/* Center Column - Location */}
              <div className="flex flex-col md:items-center text-left md:text-center">
                <h4 className="font-sans font-bold text-xs uppercase mb-6 tracking-widest text-brand-gold">Location</h4>
                <a href="https://maps.app.goo.gl/kTFfhnrrtRm4yx8C7" target="_blank" rel="noopener noreferrer" className="flex flex-col md:items-center gap-2 text-brand-cream/70 text-sm font-light hover:text-brand-gold transition-colors mb-6 group">
                  <MapPin className="text-brand-gold group-hover:scale-110 transition-transform mb-1" size={18} />
                  <span>Zion Z1, off Sindhu Bhavan Marg,<br className="hidden md:block"/> Thaltej, Ahmedabad</span>
                </a>
                <Button variant="outline" onClick={handleDirections} className="text-[10px] py-2 px-6">Get Directions</Button>
              </div>

              {/* Right Column - Connect */}
              <div className="flex flex-col md:items-end text-left md:text-right">
                <h4 className="font-sans font-bold text-xs uppercase mb-6 tracking-widest text-brand-gold">Connect</h4>
                <div className="space-y-4 text-brand-cream/70 text-sm flex flex-col md:items-end">
                  <a href="tel:+918866557131" className="flex items-center gap-3 md:flex-row-reverse hover:text-brand-gold transition-colors group">
                    <Phone className="text-brand-gold group-hover:scale-110 transition-transform" size={16} />
                    <span>+91 88665 57131</span>
                  </a>
                  <div className="flex items-center gap-3 md:flex-row-reverse">
                    <Clock className="text-brand-gold" size={16} />
                    <span>Daily: 10:00 AM – 9:30 PM</span>
                  </div>
                  <div className="pt-4">
                      <Button onClick={() => window.open("https://wa.me/918866557131", "_blank")} className="gap-2 w-full md:w-auto">
                          <MessageCircle size={18} />
                          Chat on WhatsApp
                      </Button>
                  </div>
                </div>
              </div>

            </div>
            <div className="border-t border-brand-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-brand-cream/30 uppercase tracking-widest">
              <p>&copy; {new Date().getFullYear()} Blades & Scissors.</p>
              <p className="mt-2 md:mt-0">Designed for Luxury</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;