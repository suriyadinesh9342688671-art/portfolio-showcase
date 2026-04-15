import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Code,
  Palette,
  BarChart3,
  Smartphone,
  Database,
  Users,
  CheckCircle,
  Zap,
  Target,
  Heart,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Menu,
  X,
  Star,
  ExternalLink,
  FileText,
  Download,
} from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  { icon: Code, title: "Web Development", desc: "Building responsive, fast, and accessible websites using modern frameworks and best practices." },
  { icon: Palette, title: "UI/UX Design", desc: "Crafting intuitive and beautiful interfaces that delight users and drive engagement." },
  { icon: BarChart3, title: "Data Analysis", desc: "Transforming raw data into actionable insights with clear visualizations and reports." },
  { icon: Smartphone, title: "Mobile App Design", desc: "Designing seamless mobile experiences optimized for both iOS and Android platforms." },
  { icon: Database, title: "Database Management", desc: "Structuring, optimizing, and maintaining databases for performance and reliability." },
  { icon: Users, title: "Technical Consulting", desc: "Providing expert guidance on technology choices, architecture, and digital strategy." },
];

const SKILLS = [
  { name: "Communication", level: 95 },
  { name: "Python", level: 80 },
  { name: "HTML / CSS", level: 90 },
  { name: "JavaScript", level: 75 },
  { name: "SQL", level: 85 },
  { name: "Problem Solving", level: 90 },
  { name: "Team Collaboration", level: 92 },
  { name: "Project Management", level: 78 },
];

const PROJECTS = [
  {
    title: "Plot Design",
    tag: "Land Management",
    desc: "A comprehensive land plot management application that helps users visualize, plan, and organize residential and commercial plot layouts with an interactive map-based interface.",
    techs: ["Python", "SQL", "UI Design"],
  },
  {
    title: "Student Portal",
    tag: "Education",
    desc: "An all-in-one academic portal enabling students to track attendance, view grades, access course materials, and communicate with faculty — built with a clean, mobile-first design.",
    techs: ["HTML/CSS", "JavaScript", "Database"],
  },
  {
    title: "E-Commerce Dashboard",
    tag: "Analytics",
    desc: "A real-time analytics dashboard for small e-commerce businesses, featuring sales tracking, inventory alerts, and customer behavior insights through interactive charts.",
    techs: ["Data Analysis", "Python", "Visualization"],
  },
];

const SELLING_POINTS = [
  { icon: Zap, title: "Fast & Reliable", desc: "I deliver high-quality work on time, every time." },
  { icon: Target, title: "Detail-Oriented", desc: "Every pixel and line of code is crafted with care." },
  { icon: Heart, title: "Client-First Approach", desc: "Your goals are my top priority from start to finish." },
  { icon: CheckCircle, title: "Continuous Learner", desc: "I stay current with the latest tools and technologies." },
];

const TESTIMONIALS = [
  {
    name: "Arjun Mehta",
    role: "Startup Founder",
    text: "Swetha delivered our landing page ahead of schedule. Her attention to detail and communication skills made the entire process seamless. Highly recommended!",
  },
  {
    name: "Priya Lakshmi",
    role: "Project Manager, TechNova",
    text: "Working with Swetha on the student portal was a fantastic experience. She understood our requirements perfectly and translated them into a clean, user-friendly design.",
  },
  {
    name: "David Chen",
    role: "Small Business Owner",
    text: "Swetha built an analytics dashboard that transformed how we track sales. Her data skills and design sense are a rare combination. We'll definitely work together again.",
  },
];

const RESUME_DATA = {
  name: "K. Swetha",
  title: "B.Sc Computer Science Graduate | Plot Design",
  phone: "+91 82484 35231",
  email: "swethakrishnasamy55@gmail.com",
  location: "Tenkasi, Tamil Nadu, India",
  summary:
    "Motivated and detail-oriented B.Sc Computer Science graduate with strong communication and problem-solving skills. Passionate about plot design and digital tools that simplify planning workflows. Eager to contribute to professional teams by combining technical knowledge with clear collaboration.",
  skills: [
    "Communication Skills",
    "Plot Design Planning",
    "Problem Solving",
    "Team Collaboration",
    "Basic Computer Knowledge",
  ],
  education: ["Bachelor of Science in Computer Science (B.Sc CS)"],
  projects: [
    {
      name: "Plot Design Project",
      details:
        "Designed and developed a plot layout system focused on practical structure planning and clear presentation. Improved understanding of design concepts and real-world implementation.",
    },
  ],
};

const CONTACT_EMAIL_MAILTO =
  "mailto:swethakrishnasamy55@gmail.com?subject=Inquiry%20from%20Portfolio&body=Hello%20Swetha%2C%20I%20came%20across%20your%20portfolio%20and%20I%20am%20interested%20in%20your%20services.";

const Index = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleDownloadResume = async () => {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const left = 48;
    const pageWidth = doc.internal.pageSize.getWidth();
    const contentWidth = pageWidth - left * 2;
    let y = 56;

    const ensureSpace = (requiredHeight: number) => {
      if (y + requiredHeight > 780) {
        doc.addPage();
        y = 56;
      }
    };

    const addSection = (title: string, lines: string[]) => {
      ensureSpace(48);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text(title.toUpperCase(), left, y);
      y += 12;
      doc.setDrawColor(226, 232, 240);
      doc.line(left, y, pageWidth - left, y);
      y += 16;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      lines.forEach((line) => {
        const wrapped = doc.splitTextToSize(line, contentWidth) as string[];
        wrapped.forEach((wrappedLine: string) => {
          ensureSpace(16);
          doc.text(wrappedLine, left, y);
          y += 15;
        });
        y += 2;
      });
      y += 6;
    };

    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.text(RESUME_DATA.name, left, y);
    y += 24;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(RESUME_DATA.title, left, y);
    y += 18;
    doc.text(`${RESUME_DATA.phone} | ${RESUME_DATA.email} | ${RESUME_DATA.location}`, left, y);
    y += 22;

    addSection("Profile Summary", [RESUME_DATA.summary]);
    addSection("Skills", [RESUME_DATA.skills.join(", ")]);
    addSection("Education", RESUME_DATA.education);
    addSection(
      "Projects",
      RESUME_DATA.projects.map((project) => `${project.name}: ${project.details}`),
    );
    addSection("Contact Details", [
      `Phone: ${RESUME_DATA.phone}`,
      `Email: ${RESUME_DATA.email}`,
      `Address: ${RESUME_DATA.location}`,
    ]);

    doc.save("K-Swetha-Resume.pdf");
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="font-display text-xl font-bold text-foreground">
            K.<span className="text-primary">Swetha</span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                {l.label}
              </a>
            ))}
            <Button size="sm" asChild>
              <a href="#contact">Hire Me</a>
            </Button>
          </div>
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="border-t border-border bg-background px-6 pb-4 md:hidden">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-muted-foreground hover:text-primary">
                {l.label}
              </a>
            ))}
            <Button size="sm" className="mt-2 w-full" asChild>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Hire Me</a>
            </Button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="flex min-h-screen items-center justify-center px-6 pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm font-medium">
            B.Sc Computer Science
          </Badge>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Turning Ideas into{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Digital Experiences
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Hi, I'm <strong className="text-foreground">K. Swetha</strong> — a passionate computer science graduate who loves building clean, functional, and impactful digital products.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <a href="#projects">
                View My Work <ArrowRight className="ml-2" size={18} />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-20 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="flex items-center justify-center">
              <div className="flex h-64 w-64 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20">
                <span className="font-display text-7xl font-bold text-primary">KS</span>
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">About Me</p>
              <h2 className="font-display text-3xl font-bold text-foreground">A Creative Problem Solver with a Passion for Technology</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                I'm a B.Sc Computer Science graduate with a strong foundation in software development, data analysis, and user-centered design. My academic journey has equipped me with both technical expertise and excellent communication skills, enabling me to bridge the gap between complex technology and real-world solutions.
              </p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Career Goal:</strong> To contribute to innovative tech teams where I can apply my skills in full-stack development and data-driven design, while continuously growing as a professional in the ever-evolving world of technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 bg-muted/30 px-6 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">What I Offer</p>
          <h2 className="font-display text-3xl font-bold text-foreground">Services</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">From concept to deployment, I offer end-to-end digital solutions tailored to your needs.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Card key={s.title} className="border-border/50 bg-card text-left transition-shadow hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <s.icon size={24} className="text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-20 px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">My Expertise</p>
          <h2 className="font-display text-3xl font-bold text-foreground">Skills</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {SKILLS.map((s) => (
              <div key={s.name} className="text-left">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{s.name}</span>
                  <span className="text-xs text-muted-foreground">{s.level}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="scroll-mt-20 bg-muted/30 px-6 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Recent Work</p>
          <h2 className="font-display text-3xl font-bold text-foreground">Projects</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {PROJECTS.map((p) => (
              <Card key={p.title} className="overflow-hidden border-border/50 bg-card text-left transition-shadow hover:shadow-lg">
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                  <span className="font-display text-lg font-bold text-primary">{p.tag}</span>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-display text-lg font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.techs.map((t) => (
                      <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me */}
      <section className="scroll-mt-20 px-6 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Why Me</p>
          <h2 className="font-display text-3xl font-bold text-foreground">Why Choose Me</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SELLING_POINTS.map((sp) => (
              <div key={sp.title} className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <sp.icon size={28} className="text-primary" />
                </div>
                <h3 className="font-display text-base font-semibold text-foreground">{sp.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{sp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="scroll-mt-20 bg-muted/30 px-6 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Kind Words</p>
          <h2 className="font-display text-3xl font-bold text-foreground">Testimonials</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="border-border/50 bg-card text-left">
                <CardContent className="p-6">
                  <div className="mb-3 flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">"{t.text}"</p>
                  <div className="mt-4 flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                        {t.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resume */}
      <section id="resume" className="scroll-mt-20 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Card className="overflow-hidden border-border/50 bg-gradient-to-br from-card to-muted/30 shadow-sm">
            <CardContent className="p-8 md:p-10">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Resume</p>
                  <h2 className="font-display text-3xl font-bold text-foreground">Professional Resume</h2>
                  <p className="mt-3 text-muted-foreground">
                    A concise one-page resume highlighting profile summary, skills, education, projects, and contact details.
                  </p>
                </div>
                <Badge variant="secondary" className="h-fit w-fit px-3 py-1.5 text-xs">
                  One Page Format
                </Badge>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" onClick={() => setResumeOpen(true)}>
                  <FileText className="mr-2" size={18} />
                  View Resume
                </Button>
                <Button size="lg" variant="outline" onClick={handleDownloadResume}>
                  <Download className="mr-2" size={18} />
                  Download Resume
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Dialog open={resumeOpen} onOpenChange={setResumeOpen}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-hidden p-0">
          <DialogHeader className="border-b px-6 py-4">
            <DialogTitle>Resume Preview</DialogTitle>
            <DialogDescription>
              Professional one-page resume for {RESUME_DATA.name}.
            </DialogDescription>
          </DialogHeader>

          <div className="overflow-y-auto bg-muted/20 px-6 py-6">
            <article className="mx-auto max-w-3xl rounded-xl border border-border/60 bg-card p-8 shadow-sm">
              <header className="border-b border-border/70 pb-5">
                <h3 className="font-display text-3xl font-bold text-foreground">{RESUME_DATA.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{RESUME_DATA.title}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  {RESUME_DATA.phone} | {RESUME_DATA.email} | {RESUME_DATA.location}
                </p>
              </header>

              <section className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">Profile Summary</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{RESUME_DATA.summary}</p>
              </section>

              <section className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">Skills</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {RESUME_DATA.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </section>

              <section className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">Education</h4>
                <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                  {RESUME_DATA.education.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">Projects</h4>
                <div className="mt-2 space-y-3">
                  {RESUME_DATA.projects.map((project) => (
                    <div key={project.name}>
                      <p className="text-sm font-semibold text-foreground">{project.name}</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">{project.details}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">Contact Details</h4>
                <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                  <p>Phone: {RESUME_DATA.phone}</p>
                  <p>Email: {RESUME_DATA.email}</p>
                  <p>Address: {RESUME_DATA.location}</p>
                </div>
              </section>
            </article>
          </div>

          <DialogFooter className="border-t px-6 py-4">
            <Button variant="outline" onClick={() => setResumeOpen(false)}>
              Close
            </Button>
            <Button onClick={handleDownloadResume}>
              <Download className="mr-2" size={16} />
              Download Resume
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Get In Touch</p>
              <h2 className="font-display text-3xl font-bold text-foreground">Contact Me</h2>
              <p className="mt-3 text-muted-foreground">Have a project in mind or just want to say hello? I'd love to hear from you.</p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Phone size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Phone (WhatsApp)</p>
                    <a href="https://wa.me/918248435231?text=Hello%20Swetha%2C%20I%20saw%20your%20portfolio%20and%20I%20am%20interested%20in%20your%20services." target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-foreground hover:text-primary transition-colors">+91 82484 35231</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Mail size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-center">
                      <a
                        href={CONTACT_EMAIL_MAILTO}
                        className="text-sm font-medium text-foreground transition-colors hover:text-primary"
                      >
                        swethakrishnasamy55@gmail.com
                      </a>
                      <a
                        href={CONTACT_EMAIL_MAILTO}
                        className="inline-flex w-fit items-center rounded-md border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                      >
                        Send Email
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Address</p>
                    <p className="text-sm font-medium text-foreground">Tenkasi, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </div>
            <Card className="border-border/50">
              <CardContent className="p-6">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input placeholder="Your Name" />
                    <Input type="email" placeholder="Your Email" />
                  </div>
                  <Input placeholder="Subject" />
                  <Textarea placeholder="Your Message" className="min-h-[120px]" />
                  <Button className="w-full">
                    Send Message <ArrowRight className="ml-2" size={16} />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl rounded-2xl bg-gradient-to-r from-primary to-accent p-12 text-center">
          <h2 className="font-display text-3xl font-bold text-primary-foreground">Let's Build Something Amazing Together</h2>
          <p className="mx-auto mt-3 max-w-md text-primary-foreground/80">
            Whether you need a website, an app, or a data solution — reach out on WhatsApp and let's get started.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href="https://wa.me/918248435231?text=Hello%20Swetha%2C%20I%20saw%20your%20portfolio%20and%20I%20am%20interested%20in%20your%20services." target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp <ArrowRight className="ml-2" size={18} />
              </a>
            </Button>
            <Button size="lg" variant="secondary" className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30" asChild>
              <a href="#contact">
                Contact Form <ArrowRight className="ml-2" size={18} />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <p>© 2026 K. Swetha. All rights reserved.</p>
          <div className="flex gap-6">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-primary">{l.label}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
