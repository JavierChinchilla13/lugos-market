import { site } from "@/lib/site";
import s from "./sections.module.css";

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`${s.wrap} ${s.footerIn}`}>
        <strong translate="no">{site.name}</strong>
        <span>{site.address.full}. {site.slogan}.</span>
      </div>
    </footer>
  );
}
