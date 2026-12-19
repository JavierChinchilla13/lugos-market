import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import { site, whatsappUrl } from "@/lib/site";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <header className={styles.bar}>
        <span className={styles.barName}>{site.shortName}</span>
        <ThemeToggle />
      </header>
      <main className={styles.main}>
        <Image className="logo-light" src="/img/logo.png" alt={`Logo de ${site.name}`} width={754} height={506} priority />
        <Image className="logo-dark" src="/img/logo-dark.png" alt={`Logo de ${site.name}`} width={754} height={506} priority />
        <h1>{site.name}</h1>
        <p>[PLACEHOLDER] Etapa 2: tokens, tema y tipografía. La portada y la descripción llegan en la etapa 3.</p>
        <a className={styles.cta} href={whatsappUrl} rel="noopener noreferrer">Escribir por WhatsApp</a>
      </main>
    </>
  );
}
