import PageHeader from "@/components/PageHeader";
import ApplicationForm from "@/components/ApplicationForm";

const Apply = () => {
  return (
    <>
      <PageHeader
        eyebrow="Admissions · Online Application"
        title="Apply Online"
        subtitle="Complete the application form below — it takes just a few minutes. Our team will contact you to schedule your assessment session."
      />
      <section className="section-padding bg-cream">
        <div className="max-w-4xl mx-auto mb-12">
          <ApplicationForm />
        </div>
      </section>
    </>
  );
};

export default Apply;
