export function SkillsSection() {
  const skills = [
    { name: "Python", level: 78, color: "bg-chart-5" },
    { name: "Machine Learning", level: 75, color: "bg-chart-1" },
    { name: "Node.js", level: 85, color: "bg-chart-2" },
    { name: "PHP", level: 90, color: "bg-chart-3" },
    { name: "Vue", level: 78, color: "bg-primary" },
    { name: "TypeScript", level: 72, color: "bg-chart-4" },
    { name: "Database", level: 80, color: "bg-chart-3" },
    { name: "Java", level: 70, color: "bg-chart-5" },
    { name: "Go", level: 64, color: "bg-primary" },
    { name: "HTML/CSS", level: 95, color: "bg-destructive" },
    { name: "JavaScript", level: 85, color: "bg-chart-2" },
    { name: "NoSQL", level: 75, color: "bg-chart-1" },
  ]

  return (
    <section id="skills" className="py-20 px-4 bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-2xl text-primary mb-4">{"> SKILL_TREE.DAT"}</h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="bg-card border-4 border-primary p-8">
          <div className="mb-6">
            <h3 className="text-lg text-primary mb-2">CURRENT ABILITIES</h3>
            <p className="text-sm text-muted-foreground">{"> Skill points allocated across various tech trees"}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-pixel">{skill.name.toUpperCase()}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">LVL</span>
                    <span className="text-sm text-primary">{skill.level}</span>
                  </div>
                </div>

                <div className="relative">
                  <div className="w-full h-6 bg-secondary border-2 border-border relative overflow-hidden">
                    <div
                      className={`h-full ${skill.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    ></div>

                    <div className="absolute inset-0 flex">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div key={i} className="flex-1 border-r border-border last:border-r-0"></div>
                      ))}
                    </div>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs text-foreground font-bold mix-blend-difference">{skill.level}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-xs text-muted-foreground">TOTAL EXP</p>
                <p className="text-lg text-green">77,777</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">SKILL POINTS</p>
                <p className="text-lg text-primary">947</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">PROJECTS</p>
                <p className="text-lg text-destructive">20+</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">RANK</p>
                <p className="text-lg text-chart-2">EPIC</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
