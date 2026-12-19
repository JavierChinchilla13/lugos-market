import Image from "next/image";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <Image src="/img/logo.png" alt={`Logo de ${site.name}`} width={754} height={506} priority />
      <h1>{site.name}</h1>
      <p>[PLACEHOLDER] Andamiaje de la etapa 1: el diseño llega en la etapa 2.</p>
    </main>
  );
}
