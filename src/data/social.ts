import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
} from "react-icons/fa6";
import { profile } from "./profile";

export const whatsappUrl = `https://wa.me/${profile.phone.replace(/\D/g, "")}`;

export const socialLinks = [
  { name: "GitHub", url: profile.github, icon: FaGithub },
  { name: "LinkedIn", url: profile.linkedin, icon: FaLinkedin },
  { name: "WhatsApp", url: whatsappUrl, icon: FaWhatsapp },
  { name: "Instagram", url: profile.instagram, icon: FaInstagram },
  { name: "Facebook", url: profile.facebook, icon: FaFacebook },
];
