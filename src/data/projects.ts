import type { ImageMetadata } from "astro";
import certPortalLogo from "../assets/images/cert-portal-logo.svg";
import homelabIcon from "../assets/images/homelab-icon.svg";
import voiceboardLogo from "../assets/images/voiceboard-logo.svg";
import wineLotteryLogo from "../assets/images/wine-lottery-icon.svg";
import wishlyLogo from "../assets/images/wishly-logo.png";
import { siteConfig } from "../config/site";
import hLogo from "../icons/h-logo.svg";

export interface Project {
  title: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
  statusUrl?: string;
  image: ImageMetadata;
  imageAlt: string;
  featured?: boolean;
  status?: "decommissioned";
  customLogoBackgroundColor?: string;
  technologies?: string[];
}

export const projects = [
  {
    title: "Homelab Docker",
    description:
      "My docker-based self-hosted home infrastructure for learning, experimenting, and running both self-hosted services and other personal projects.",
    repoUrl: "https://github.com/halvorot/homelab-docker",
    liveUrl: "https://homelab.halvorteigen.no",
    statusUrl: siteConfig.links.status,
    image: homelabIcon,
    imageAlt: "Homelab logo",
    featured: true,
    technologies: ["Docker", "Networking", "Self-hosting"],
  },
  {
    title: "This website",
    description:
      "My resume and portfolio site, built with Astro and deployed through an automated delivery pipeline.",
    repoUrl: "https://github.com/halvorot/halvorot.github.io",
    liveUrl: "https://halvorteigen.no",
    image: hLogo,
    imageAlt: "Halvor Teigen logo",
    technologies: ["Astro", "TypeScript", "TailwindCSS"],
  },
  {
    title: "CertPortal",
    description:
      "A portal for browsing and tracking certifications, while also reading and leaving reviews.",
    repoUrl: "https://github.com/halvorot/cert-portal",
    image: certPortalLogo,
    imageAlt: "Cert Portal logo",
  },
  {
    title: "VoiceBoard",
    description:
      "An experiment in turning spoken input into whiteboard-style output for faster idea capture using AI.",
    repoUrl: "https://github.com/halvorot/speech-to-whiteboard",
    liveUrl: "https://voiceboard.halvorteigen.no",
    image: voiceboardLogo,
    imageAlt: "VoiceBoard logo",
    technologies: ["AI", "Kotlin", "React", "Supabase"],
  },
  {
    title: "Wishly",
    description:
      "A wishlist app concept for collecting, organizing, and sharing gift ideas in one place.",
    repoUrl: "https://github.com/halvorot/wishly-wishlist-app/tree/main",
    image: wishlyLogo,
    imageAlt: "Wishly logo",
    customLogoBackgroundColor: "#141414",
    technologies: ["FlutterFlow", "Firebase", "iOS"],
  },
  {
    title: "Wine Lottery Website",
    description:
      "A website for hosting wine lotteries with a simple, public-facing presentation layer.",
    repoUrl: "https://github.com/halvorot/wine-lottery-website",
    liveUrl: "https://vinlotteri.halvorteigen.no",
    image: wineLotteryLogo,
    imageAlt: "Wine Lottery logo",
  },
  {
    title: "Homelab k8s",
    description:
      "My earlier Kubernetes-based homelab setup, kept as a reference after being decommissioned.",
    repoUrl: "https://github.com/halvorot/homelab-k8s",
    image: homelabIcon,
    imageAlt: "Homelab logo",
    status: "decommissioned",
    technologies: ["Kubernetes", "Proxmox"],
  },
] satisfies Project[];
