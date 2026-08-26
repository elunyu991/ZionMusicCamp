import PageHeader from "@/components/PageHeader";
import ProgramsSection from "@/components/ProgramsSection";
import VideoSection from "@/components/VideoSection";

const Programs = () => {
  return (
    <>
      <PageHeader
        eyebrow="What We Offer"
        title="Our Programs"
        subtitle="From first lessons to full ensemble — discover the programs that develop your skills, creativity, and confidence."
      />
      <ProgramsSection />
      <VideoSection />
    </>
  );
};

export default Programs;
