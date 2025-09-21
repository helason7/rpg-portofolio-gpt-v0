export function ProjectsSection() {
  const projects = [
    {
      id: 1,
      name: "E-Commerce Platform",
      type: "MAIN QUEST",
      difficulty: "LEGENDARY",
      tech: ["React", "Node.js", "MongoDB"],
      status: "COMPLETED",
      reward: "1000 EXP",
      description: "Built a full-stack e-commerce platform with payment integration and admin dashboard.",
      image: "/8-bit-pixel-art-e-commerce-website-interface-retro.jpg",
    },
    {
      id: 2,
      name: "Task Management App",
      type: "SIDE QUEST",
      difficulty: "EPIC",
      tech: ["Vue.js", "Firebase"],
      status: "COMPLETED",
      reward: "750 EXP",
      description: "Created a collaborative task management application with real-time updates.",
      image: "/8-bit-pixel-art-task-management-app-interface-retr.jpg",
    },
    {
      id: 3,
      name: "Weather Dashboard",
      type: "DAILY QUEST",
      difficulty: "RARE",
      tech: ["JavaScript", "API"],
      status: "COMPLETED",
      reward: "500 EXP",
      description: "Developed a responsive weather dashboard with location-based forecasts.",
      image: "/8-bit-pixel-art-weather-app-interface-retro-gaming.jpg",
    },
    {
      id: 4,
      name: "Portfolio Website",
      type: "SPECIAL QUEST",
      difficulty: "MYTHIC",
      tech: ["Next.js", "Tailwind"],
      status: "IN PROGRESS",
      reward: "??? EXP",
      description: "Crafting an epic RPG-themed portfolio to showcase my adventures.",
      image: "/8-bit-pixel-art-portfolio-website-interface-retro-.jpg",
    },
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "LEGENDARY":
        return "text-accent"
      case "MYTHIC":
        return "text-destructive"
      case "EPIC":
        return "text-chart-4"
      case "RARE":
        return "text-primary"
      default:
        return "text-foreground"
    }
  }

  const getStatusColor = (status: string) => {
    return status === "COMPLETED" ? "text-primary" : "text-accent"
  }

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-2xl text-primary mb-4">{"> QUEST_LOG.JSON"}</h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="bg-card border-4 border-primary p-6">
          <div className="mb-6">
            <h3 className="text-lg text-primary mb-2">COMPLETED ADVENTURES</h3>
            <p className="text-sm text-muted-foreground">{"> A record of epic coding quests and legendary projects"}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-secondary border-2 border-border p-4 hover:border-primary transition-all duration-300 shake group"
              >
                <div className="mb-4">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.name}
                    className="w-full h-32 object-cover border-2 border-border"
                  />
                </div>

                <div className="mb-3">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-sm text-foreground font-bold">{project.name.toUpperCase()}</h4>
                    <span className={`text-xs ${getStatusColor(project.status)}`}>{project.status}</span>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground">{project.type}</span>
                    <span className={getDifficultyColor(project.difficulty)}>{project.difficulty}</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                <div className="mb-4">
                  <p className="text-xs text-muted-foreground mb-2">TOOLS USED:</p>
                  <div className="flex flex-wrap gap-1">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-primary/20 text-primary text-xs border border-primary/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-border">
                  <span className="text-xs text-muted-foreground">REWARD:</span>
                  <span className="text-xs text-accent">{project.reward}</span>
                </div>

                <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-xs text-primary">{"> Click to view quest details..."}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-xs text-muted-foreground">QUESTS COMPLETED</p>
                <p className="text-lg text-primary">25</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">TOTAL EXP GAINED</p>
                <p className="text-lg text-accent">15,750</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">SUCCESS RATE</p>
                <p className="text-lg text-destructive">98%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">CURRENT STREAK</p>
                <p className="text-lg text-chart-2">12</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
