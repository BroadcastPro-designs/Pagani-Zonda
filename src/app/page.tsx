import Hero from "@/components/Hero";
import Heritage from "@/components/Heritage";
import Specs from "@/components/Specs";
import Models from "@/components/Models";
import Gallery from "@/components/Gallery";
import SoundExperience from "@/components/SoundExperience";
import Footer from "@/components/Footer";
import CarViewer from "@/components/CarViewer";
import GSAPScroller from "@/components/GSAPScroller";
import ReadingProgress from "@/components/ReadingProgress";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <ReadingProgress />
      <Hero />
      <CarViewer />
      <Heritage />
      <Specs />
      <Models />
      <Gallery />
      <SoundExperience />
      <Footer />
      <GSAPScroller />
    </>
  );
}