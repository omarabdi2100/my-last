import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">About Me</h1>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            I'm a passionate full-stack developer with a love for creating beautiful, functional, and user-centered
            digital experiences.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Image & Bio */}
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>My Story</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  With over 5 years of experience in web development, I've had the privilege of working with startups,
                  agencies, and enterprise companies to bring their digital visions to life. My journey began with a
                  curiosity about how websites work, which quickly evolved into a passion for creating exceptional user
                  experiences.
                </p>
                <p>
                  I specialize in modern web technologies including React, Next.js, Node.js, and cloud platforms. I
                  believe in writing clean, maintainable code and following best practices to ensure scalable and
                  performant applications.
                </p>
                <p>
                  When I'm not coding, you can find me exploring new technologies, contributing to open-source projects,
                  or sharing knowledge through blog posts and mentoring junior developers.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>What I Do</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Frontend Development</h4>
                    <p className="text-sm text-muted-foreground">
                      Creating responsive, interactive user interfaces with modern frameworks.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Backend Development</h4>
                    <p className="text-sm text-muted-foreground">
                      Building robust APIs and server-side applications with scalable architecture.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">UI/UX Design</h4>
                    <p className="text-sm text-muted-foreground">
                      Designing intuitive user experiences with attention to detail and usability.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">DevOps & Deployment</h4>
                    <p className="text-sm text-muted-foreground">
                      Setting up CI/CD pipelines and deploying applications to cloud platforms.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Facts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm">Location</h4>
                  <p className="text-muted-foreground">San Francisco, CA</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Experience</h4>
                  <p className="text-muted-foreground">5+ Years</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Education</h4>
                  <p className="text-muted-foreground">BS Computer Science</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Languages</h4>
                  <p className="text-muted-foreground">English, Spanish</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Interests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Photography</Badge>
                  <Badge variant="secondary">Travel</Badge>
                  <Badge variant="secondary">Music</Badge>
                  <Badge variant="secondary">Gaming</Badge>
                  <Badge variant="secondary">Hiking</Badge>
                  <Badge variant="secondary">Reading</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
