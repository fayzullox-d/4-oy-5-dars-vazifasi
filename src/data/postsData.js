/** @format */

import containerTech from "../assets/Container.png";
import containerProductivity from "../assets/Container-1.png";
import containerDesign from "../assets/Container-2.png";
import overlayFast from "../assets/Overlay.png";
import overlaySecure from "../assets/Overlay-1.png";
import overlayManage from "../assets/Overlay-2.png";
import calendarIcon from "../assets/SVG.png";

export const assetsIcons = {
  calendarIcon,
};

export const featuresData = [
  {
    id: 1,
    title: "Fast",
    description:
      "Lightning-fast performance with modern web technologies for the best reading experience.",
    icon: overlayFast,
  },
  {
    id: 2,
    title: "Secure",
    description:
      "Your data is protected with industry-standard security practices and encryption.",
    icon: overlaySecure,
  },
  {
    id: 3,
    title: "Easy to Manage",
    description:
      "Intuitive admin controls make content management effortless and enjoyable.",
    icon: overlayManage,
  },
];

export const latestPostsData = [
  {
    id: 1,
    tag: "Technology",
    tagTone: "purple",
    date: "Nov 20, 2025",
    title: "The Future of Web Development",
    excerpt:
      "Exploring the latest trends and technologies shaping the future of web development in 2026.",
    image: containerTech,
  },
  {
    id: 2,
    tag: "Productivity",
    tagTone: "blue",
    date: "Nov 18, 2025",
    title: "Mastering Productivity",
    excerpt:
      "Proven strategies and tools to boost your productivity and achieve your goals faster.",
    image: containerProductivity,
  },
  {
    id: 3,
    tag: "Design",
    tagTone: "pink",
    date: "Nov 15, 2025",
    title: "Design Principles That Matter",
    excerpt:
      "Essential design principles every creator should know to build stunning user experiences.",
    image: containerDesign,
  },
];
