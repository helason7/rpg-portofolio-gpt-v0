export function ProjectsSection() {
  const projects = [
    {
      id: 1,
      name: "Maintenance Check & Safety (MCKY)",
      type: "SPECIAL QUEST",
      difficulty: "LEGENDARY",
      tech: ["Vue", "FlaskAPI", "Python", "Firebase", "TensorFlow"],
      status: "COMPLETED",
      reward: "1000 EXP",
      description: "Build an website & analysis the data for maintenance check & safety fleet for logistics base on Machine Learning.",
      image: "/project/mcky-dashboard.png",
      link: "https://mcky.vercel.app/#/maintenance-distribution",
    },
    {
      id: 2,
      name: "Chat Sentiment Analysis (NLP)",
      type: "WEEKLY QUEST",
      difficulty: "EPIC",
      tech: ["TensorFlow", "Streamlit", "Python", "NLTK", "huggingface"],
      status: "COMPLETED",
      reward: "750 EXP",
      description: "Developed an NLP chat application with sentiment analysis using TensorFlow and Streamlit.",
      image: "/project/chat-sentiment.png",
      link: "https://huggingface.co/spaces/HelasOn7/NLP-Chat-Sentiment",
    },
    {
      id: 3,
      name: "Baseketball Player Injury Prediction",
      type: "MONTHLY QUEST",
      difficulty: "RARE",
      tech: ["Decision Tree", "AdaBoost", "Random Forest", "Python", "Streamlit", "KNN", "kaggle"],
      status: "COMPLETED",
      reward: "500 EXP",
      description: "Developed an injury prediction model for basketball players using ensemble learning techniques.",
      image: "/8-bit-pixel-art-weather-app-interface-retro-gaming.jpg",
      link: "https://huggingface.co/spaces/HelasOn7/Basketball_Player_Injury",
    },
    {
      id: 4,
      name: "Portfolio Website",
      type: "SIDE QUEST",
      difficulty: "MYTHIC",
      tech: ["Next.js", "Tailwind"],
      status: "IN PROGRESS",
      reward: "??? EXP",
      description: "Crafting an epic RPG-themed portfolio to showcase my adventures.",
      image: "/8-bit-pixel-art-portfolio-website-interface-retro-.jpg",
      link: "https://github.com/helason7/rpg-portfolio",
    },
    {
      id: 5,
      name: "ETL Process Automation",
      type: "MONTHLY QUEST",
      difficulty: "NORMAL",
      tech: ["AirFlow", "ElasticSearch", "Kibana", "Python", "GreatExpectations", "Postgres", "Docker"],
      status: "COMPLETED",
      reward: "500 EXP",
      description: "Performing ETL processes. From raw data, creating scheduling processes for data processing, to creating dashboards that will be used for analysis and also provide business insights and recommendations.",
      image: "/project/etl.jpg",
      link: "https://github.com/helason7/ETL-processing",
    },
    {
      id: 6,
      name: "Portaverse",
      type: "DAILY QUEST",
      difficulty: "EPIC",
      tech: ["Node.js", "Nest.js", "Express", "AWS S3", "Huawei OBS", "Postgres", "Docker", "jenkins", "argoCD"],
      status: "COMPLETED",
      reward: "1000 EXP",
      description: "Create a REST API (Back-End) with the Node.js Framework (Nest.js and Express.js) based on the assigned task, as well as migrate the code from AWS S3 to Huawei OBS, and deploy it to a production environment with Jenkins and ArgoCD.",
      image: "/project/portaverse.png",
      link: "https://portaverse.pelindo.co.id/",
    },
    {
      id: 7,
      name: "E-Service Pelindo",
      type: "DAILY QUEST",
      difficulty: "MYTHIC",
      tech: ["PHP", "CI", "Oracle", "HTML", "Javascript", "CSS"],
      status: "COMPLETED",
      reward: "1000 EXP",
      description: "Create Rest API with PHP using CURL to Integrated to billing system and also make sure that existing system is keep running well, ensure the data flow is running well for billing system, and also make sure that the customers can make booking orders & payment.",
      image: "/project/eservice.png",
      link: "https://eservice.pelindo.co.id/",
    },
    {
      id: 8,
      name: "Autogate, Customs Modul, & Post-Gate system",
      type: "DAILY QUEST",
      difficulty: "LEGENDARY",
      tech: ["Laravel", "Vue", "Oracle", "lumen", "Javascript", "CSS"],
      status: "COMPLETED",
      reward: "1000 EXP",
      description: "Created Rest API (Back-end) for integrated to gate surrounding system with laravel lumen. Created Customs Modul Apps for the Customs (Front-End) to monitoring, hold and release container. Created Post-Gate Apps for Buffering Area after Tapping Card to handling the recjected Truck / Container, Create an PL for ordering association Truck – Container on Yard.",
      image: "/8-bit-pixel-art-e-commerce-website-interface-retro.jpg",
      link: "",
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
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary underline hover:text-accent transition-colors duration-200"
                    >
                      {"> Click to view quest details..."}
                    </a>
                  ) : (
                    <span className="text-xs text-muted-foreground">No link available</span>
                  )}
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
