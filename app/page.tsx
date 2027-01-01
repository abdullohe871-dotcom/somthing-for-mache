import { ScrollStory } from "@/components/ScrollStory";
import { MenuStrip } from "@/components/MenuStrip";
import { AtmosphereGallery } from "@/components/AtmosphereGallery";
import { Reviews } from "@/components/Reviews";
import { Locations } from "@/components/Locations";

export default function HomePage() {
  return (
    <>
      <ScrollStory />
      <MenuStrip />
      <AtmosphereGallery />
      <Reviews />
      <Locations />
    </>
  );
}
