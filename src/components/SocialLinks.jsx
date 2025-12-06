import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";

export default function SocialLinks({ socials }) {
  return (
    <div className="flex items-center gap-3">
      {socials.github && <Link href={socials.github} className="text-2xl text-gray-700 hover:text-primary"><FaGithub /></Link>}
      {socials.linkedin && <Link href={socials.linkedin} className="text-2xl text-gray-700 hover:text-primary"><FaLinkedin /></Link>}
      {socials.twitter && <Link href={socials.twitter} className="text-2xl text-gray-700 hover:text-secondary"><FaTwitter /></Link>}
      {socials.facebook && <Link href={socials.facebook} className="text-2xl text-gray-700 hover:text-secondary"><FaFacebook /></Link>}
    </div>
  );
}
