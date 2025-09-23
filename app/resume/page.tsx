import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, MapPin, Mail, Phone, Globe } from "lucide-react"

const experience = [
  {
    title: "Senior Full Stack Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    period: "2022 - Present",
    description:
      "Lead development of scalable web applications using React, Next.js, and Node.js. Mentored junior developers and implemented best practices for code quality and performance.",
    achievements: [
      "Increased application performance by 40% through optimization",
      "Led a team of 5 developers on major product launches",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Remote",
    period: "2020 - 2022",
    description:
      "Developed and maintained multiple client projects using modern web technologies. Collaborated with design teams to implement pixel-perfect user interfaces.",
    achievements: [
      "Built 15+ responsive web applications from scratch",
      "Reduced bug reports by 50% through comprehensive testing",
      "Improved user engagement by 35% with UX optimizations",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Digital Agency",
    location: "New York, NY",
    period: "2019 - 2020",
    description:
      "Specialized in creating interactive user interfaces and optimizing web performance. Worked closely with clients to understand requirements and deliver solutions.",
    achievements: [
      "Delivered 20+ client projects on time and within budget",
      "Achieved 98% client satisfaction rating",
      "Reduced page load times by 45% across all projects",
    ],
  },
]

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "University of California, Berkeley",
    period: "2015 - 2019",
    details: "Graduated Magna Cum Laude, GPA: 3.8/4.0",
  },
  {
    degree: "Full Stack Web Development Bootcamp",
    school: "General Assembly",
    period: "2019",
    details: "Intensive 12-week program covering modern web development",
  },
]

export default function ResumePage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-24 pb-8 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">John Doe</h1>
              <h2 className="text-xl text-muted-foreground mb-4">Senior Full Stack Developer</h2>

              {/* Contact Info */}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  San Francisco, CA
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  john@example.com
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  (555) 123-4567
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  johndoe.dev
                </div>
              </div>
            </div>

            <Button size="lg" className="shrink-0">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Professional Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Professional Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Experienced Full Stack Developer with 5+ years of expertise in building scalable web applications using
                modern technologies. Proven track record of leading development teams, implementing best practices, and
                delivering high-quality solutions that drive business growth. Passionate about clean code, user
                experience, and continuous learning.
              </p>
            </CardContent>
          </Card>

          {/* Experience */}
          <Card>
            <CardHeader>
              <CardTitle>Professional Experience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              {experience.map((job, index) => (
                <div key={index} className="border-l-2 border-primary/20 pl-6 relative">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full" />

                  <div className="space-y-3">
                    <div>
                      <h3 className="text-lg font-semibold">{job.title}</h3>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-medium">{job.company}</span>
                        <span className="hidden sm:inline">•</span>
                        <span>{job.location}</span>
                        <span className="hidden sm:inline">•</span>
                        <span>{job.period}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed">{job.description}</p>

                    <div className="space-y-1">
                      <h4 className="text-sm font-medium">Key Achievements:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        {job.achievements.map((achievement, achIndex) => (
                          <li key={achIndex}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Education */}
          <Card>
            <CardHeader>
              <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="space-y-2">
                  <h3 className="font-semibold">{edu.degree}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-medium">{edu.school}</span>
                    <span className="hidden sm:inline">•</span>
                    <span>{edu.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{edu.details}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Skills Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Core Technologies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {[
                  "JavaScript",
                  "TypeScript",
                  "React",
                  "Next.js",
                  "Node.js",
                  "Python",
                  "PostgreSQL",
                  "MongoDB",
                  "AWS",
                  "Docker",
                  "Git",
                  "Tailwind CSS",
                  "GraphQL",
                  "REST APIs",
                ].map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </main>
  )
}
