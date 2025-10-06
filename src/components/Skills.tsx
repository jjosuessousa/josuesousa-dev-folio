import { Code, Database, Globe, GitBranch, Server, Smartphone } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Linguagens',
      icon: Code,
      skills: [
        { name: 'JavaScript', level: 80 },
        { name: 'PHP', level: 85 },
        { name: 'Java', level: 75 },
        { name: 'Python', level: 70 },
      ],
    },
    {
      title: 'Frameworks',
      icon: Smartphone,
      skills: [
        { name: 'Laravel', level: 80 },
        { name: 'React Native', level: 70 },
      ],
    },
    {
      title: 'Web',
      icon: Globe,
      skills: [
        { name: 'HTML', level: 90 },
        { name: 'CSS', level: 85 },
      ],
    },
    {
      title: 'Banco de Dados',
      icon: Database,
      skills: [
        { name: 'MySQL', level: 85 },
      ],
    },
    {
      title: 'Ferramentas',
      icon: GitBranch,
      skills: [
        { name: 'Git', level: 80 },
        { name: 'Linux', level: 75 },
      ],
    },
    {
      title: 'Redes',
      icon: Server,
      skills: [
        { name: 'Packet Tracer', level: 75 },
      ],
    },
  ];

  return (
    <section id="habilidades" className="section-container bg-muted/30">
      <div className="text-center mb-12 animate-fade-in">
        <h2 className="section-title">
          Habilidades <span className="gradient-text">Técnicas</span>
        </h2>
        <p className="section-subtitle">Tecnologias que domino e utilizo no dia a dia</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {skillCategories.map((category, index) => (
          <Card
            key={index}
            className="card-tech animate-scale-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-lg">
                <category.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
            </div>

            <div className="space-y-4">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-foreground">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Skills;
