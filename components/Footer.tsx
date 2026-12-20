import { site } from "@/lib/site";
import s from "./sections.module.css";

export default function Footer() {
  return (
    <footer className={`${s.wrap} ${s.footer}`}>
      <span>{site.name} · {site.address.full}</span>
      <span>{site.slogan}.</span>
    </footer>
  );
}
