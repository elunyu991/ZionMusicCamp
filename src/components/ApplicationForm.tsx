import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Printer, CheckCircle2, RefreshCw, MessageCircle, Mail } from "lucide-react";
import { campInfo, instrumentFees, trainingCenters, programInfo } from "@/lib/camp";

const applicationSchema = z.object({
  studentName: z.string().min(3, "Please enter the student's full name"),
  age: z.string().min(1, "Please enter the student's age"),
  gender: z.string().min(1, "Please select gender"),
  guardianName: z.string().min(3, "Please enter the parent/guardian's name"),
  guardianPhone: z.string().min(9, "Please enter a valid phone number"),
  studentPhone: z.string().optional(),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  homeArea: z.string().min(2, "Please enter home area / district"),
  center: z.string().min(1, "Please select a training center"),
  program: z.string().min(1, "Please select a program"),
  experienceLevel: z.string().min(1, "Please select experience level"),
  church: z.string().optional(),
  emergencyContact: z.string().optional(),
  heardAbout: z.string().optional(),
  scholarship: z.string().min(1, "Please select an option"),
  motivation: z.string().min(10, "Please tell us a little more (at least 10 characters)"),
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

const programOptions = [
  "Certificate in Contemporary Music Practice",
  ...instrumentFees.map((f) => f.instrument),
  "Children's Music Camp",
  "Gospel Band Training",
  "Talent Discovery Workshop",
];

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-border bg-card font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50";
const labelClass = "block font-heading text-sm font-semibold text-primary mb-2";
const errorClass = "font-body text-xs text-red-600 mt-1";

const buildMessage = (d: ApplicationFormValues) => {
  return [
    "ZION MUSIC CAMP — ONLINE APPLICATION",
    "-------------------------------------",
    `Student Name: ${d.studentName}`,
    `Age: ${d.age}  |  Gender: ${d.gender}`,
    `Parent/Guardian: ${d.guardianName}`,
    `Guardian Phone: ${d.guardianPhone}`,
    d.studentPhone ? `Student Phone: ${d.studentPhone}` : "",
    d.email ? `Email: ${d.email}` : "",
    `Home Area / District: ${d.homeArea}`,
    `Preferred Center: ${d.center}`,
    `Program: ${d.program}`,
    `Experience Level: ${d.experienceLevel}`,
    d.church ? `Church/Denomination: ${d.church}` : "",
    d.emergencyContact ? `Emergency Contact: ${d.emergencyContact}` : "",
    d.heardAbout ? `How did you hear about us: ${d.heardAbout}` : "",
    `Scholarship Needed: ${d.scholarship}`,
    "",
    "WHY I WANT TO JOIN:",
    d.motivation,
  ]
    .filter((line) => line !== "")
    .join("\n");
};

const ApplicationForm = () => {
  const [submitted, setSubmitted] = useState<ApplicationFormValues | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: { center: "Kichinjagi Main", program: programOptions[0] },
  });

  const onSubmit = (values: ApplicationFormValues) => {
    setSubmitted(values);
  };

  const message = submitted ? buildMessage(submitted) : "";
  const waLink = `https://wa.me/${campInfo.phoneRaw.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
  const mailLink = `mailto:${campInfo.email}?subject=${encodeURIComponent(
    `Online Application — ${submitted?.studentName ?? ""}`
  )}&body=${encodeURIComponent(message)}`;

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto bg-card rounded-2xl shadow-sm border border-border p-8 md:p-12 animate-fade-up">
        <div className="text-center mb-8">
          <CheckCircle2 className="w-16 h-16 text-gold mx-auto mb-4" />
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-3">
            Application Ready, {submitted.studentName.split(" ")[0]}!
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            Your application has been prepared. Send it to us via WhatsApp or
            email below — our team will respond within a few days to schedule
            your assessment session.
          </p>
        </div>

        <div className="bg-cream rounded-xl border border-border p-6 mb-8 max-h-80 overflow-y-auto">
          <pre className="font-body text-sm text-foreground whitespace-pre-wrap leading-relaxed">
            {message}
          </pre>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-green-600 font-heading font-semibold text-sm uppercase tracking-wider text-white rounded-lg hover:bg-green-700 transition-colors duration-300"
          >
            <MessageCircle className="w-5 h-5" />
            Send via WhatsApp
          </a>
          <a
            href={mailLink}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-navy font-heading font-semibold text-sm uppercase tracking-wider text-gold rounded-lg hover:bg-navy-light transition-colors duration-300"
          >
            <Mail className="w-5 h-5" />
            Send via Email
          </a>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 border-2 border-border font-heading font-semibold text-sm uppercase tracking-wider text-primary rounded-lg hover:bg-muted transition-colors duration-300"
          >
            <Printer className="w-5 h-5" />
            Print / Save
          </button>
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => {
              setSubmitted(null);
              reset();
            }}
            className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Start a new application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-4xl mx-auto bg-card rounded-2xl shadow-sm border border-border p-6 md:p-12"
      noValidate
    >
      <div className="flex items-center gap-3 mb-8">
        <Send className="w-6 h-6 text-gold" />
        <h2 className="font-heading text-xl md:text-2xl font-bold text-primary">
          Student Application Form
        </h2>
      </div>

      {/* Student details */}
      <h3 className="font-heading text-sm font-bold text-gold-dark uppercase tracking-wider mb-4 pb-2 border-b border-border">
        Student Details
      </h3>
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        <div className="md:col-span-2">
          <label className={labelClass}>Full Name *</label>
          <input {...register("studentName")} placeholder="e.g. Akello Grace" className={inputClass} />
          {errors.studentName && <p className={errorClass}>{errors.studentName.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Age *</label>
          <input {...register("age")} type="number" min={6} max={25} placeholder="6–25" className={inputClass} />
          {errors.age && <p className={errorClass}>{errors.age.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Gender *</label>
          <select {...register("gender")} className={inputClass}>
            <option value="">Select…</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
          </select>
          {errors.gender && <p className={errorClass}>{errors.gender.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Home Area / District *</label>
          <input {...register("homeArea")} placeholder="e.g. Soroti City" className={inputClass} />
          {errors.homeArea && <p className={errorClass}>{errors.homeArea.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Student Phone (optional)</label>
          <input {...register("studentPhone")} placeholder="e.g. 07XX XXX XXX" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Email (optional)</label>
          <input {...register("email")} type="email" placeholder="you@example.com" className={inputClass} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
      </div>

      {/* Guardian */}
      <h3 className="font-heading text-sm font-bold text-gold-dark uppercase tracking-wider mb-4 pb-2 border-b border-border">
        Parent / Guardian
      </h3>
      <div className="grid md:grid-cols-2 gap-5 mb-8">
        <div>
          <label className={labelClass}>Guardian Name *</label>
          <input {...register("guardianName")} placeholder="Parent or guardian's full name" className={inputClass} />
          {errors.guardianName && <p className={errorClass}>{errors.guardianName.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Guardian Phone *</label>
          <input {...register("guardianPhone")} placeholder="e.g. 07XX XXX XXX" className={inputClass} />
          {errors.guardianPhone && <p className={errorClass}>{errors.guardianPhone.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Emergency Contact (optional)</label>
          <input {...register("emergencyContact")} placeholder="Name & phone" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Church / Denomination (optional)</label>
          <input {...register("church")} placeholder="e.g. P.A.G. Agama" className={inputClass} />
        </div>
      </div>

      {/* Program choice */}
      <h3 className="font-heading text-sm font-bold text-gold-dark uppercase tracking-wider mb-4 pb-2 border-b border-border">
        Program & Training
      </h3>
      <div className="grid md:grid-cols-2 gap-5 mb-8">
        <div>
          <label className={labelClass}>Program / Instrument *</label>
          <select {...register("program")} className={inputClass}>
            {programOptions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {errors.program && <p className={errorClass}>{errors.program.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Preferred Training Center *</label>
          <select {...register("center")} className={inputClass}>
            {trainingCenters.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name} ({c.phone})
              </option>
            ))}
          </select>
          {errors.center && <p className={errorClass}>{errors.center.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Experience Level *</label>
          <select {...register("experienceLevel")} className={inputClass}>
            <option value="">Select…</option>
            <option value="Beginner">Beginner — never played before</option>
            <option value="Intermediate">Intermediate — some experience</option>
            <option value="Advanced">Advanced — plays and performs</option>
          </select>
          {errors.experienceLevel && <p className={errorClass}>{errors.experienceLevel.message}</p>}
        </div>
        <div>
          <label className={labelClass}>How did you hear about us?</label>
          <select {...register("heardAbout")} className={inputClass}>
            <option value="">Select…</option>
            <option value="Church">Church</option>
            <option value="School">School</option>
            <option value="Facebook">Facebook</option>
            <option value="Friend / Family">Friend / Family</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className={labelClass}>Do you need a scholarship? *</label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 font-body text-sm text-foreground">
              <input type="radio" {...register("scholarship")} value="Yes" className="accent-gold" />
              Yes, I'd like to apply for a scholarship
            </label>
            <label className="flex items-center gap-2 font-body text-sm text-foreground">
              <input type="radio" {...register("scholarship")} value="No" className="accent-gold" />
              No, I will pay the full fees
            </label>
          </div>
          {errors.scholarship && <p className={errorClass}>{errors.scholarship.message}</p>}
        </div>
      </div>

      {/* Motivation */}
      <h3 className="font-heading text-sm font-bold text-gold-dark uppercase tracking-wider mb-4 pb-2 border-b border-border">
        About Your Application
      </h3>
      <div className="mb-8">
        <label className={labelClass}>Why do you want to join Zion Music Camp? *</label>
        <textarea
          {...register("motivation")}
          rows={5}
          placeholder="Tell us about your love for music and what you hope to achieve…"
          className={`${inputClass} resize-none`}
        />
        {errors.motivation && <p className={errorClass}>{errors.motivation.message}</p>}
      </div>

      <div className="bg-cream rounded-xl border border-border p-6 mb-8 font-body text-sm text-muted-foreground leading-relaxed">
        <p className="font-heading font-semibold text-primary mb-2">
          {programInfo.name}
        </p>
        <p>
          Duration: {programInfo.duration} · Schedule: {programInfo.schedule} ·
          Venue: {programInfo.venue}
        </p>
        <p className="mt-1">
          Requirements: {programInfo.requirements} Upon submission, our team
          will contact you to schedule your friendly assessment session.
        </p>
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-gold font-heading font-semibold text-sm uppercase tracking-wider text-navy rounded-lg hover:bg-gold-light transition-colors duration-300"
      >
        <Send className="w-5 h-5" />
        Review & Submit Application
      </button>
    </form>
  );
};

export default ApplicationForm;
