import { ExternalLink, Github } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import projectCrud from '@/assets/project-crud.jpg';
import projectNetwork from '@/assets/project-network.jpg';
import projectMobile from '@/assets/project-mobile.jpg';

const Projects = () => {
  const projects = [
    {
      title: 'Sistema de Cadastro de Usuários',
      description:
        'Aplicação CRUD completa desenvolvida com PHP e MySQL, permitindo gerenciamento de usuários com operações de criar, ler, atualizar e deletar.',
      image: projectCrud,
      technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'XAMPP'],
      github: 'https://github.com/jjosuessousa',
      demo: null,
      status: 'completed',
    },
    {
      title: 'Simulação de Rede Cisco',
      description:
        'Projeto de configuração de topologias de rede corporativa utilizando Cisco Packet Tracer, incluindo roteadores, switches e protocolos de rede.',
      image: projectNetwork,
      technologies: ['Cisco Packet Tracer', 'Redes'],
      github: null,
      demo: null,
      status: 'completed',
    },
    {
      title: 'App Mobile com React Native',
      description:
        'Aplicativo mobile em desenvolvimento utilizando React Native, focado em criar interfaces modernas e responsivas para plataformas iOS e Android.',
      image: projectMobile,
      technologies: ['React Native', 'JavaScript', 'Mobile'],
      github: null,
      demo: null,
      status: 'in-progress',
    },
  ];

  return (
    <section id="projetos" className="section-container bg-background">
      <div className="text-center mb-12 animate-fade-in">
        <h2 className="section-title">
          Projetos <span className="gradient-text">Acadêmicos</span>
        </h2>
        <p className="section-subtitle">Trabalhos desenvolvidos durante minha formação</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <Card
            key={index}
            className="card-tech overflow-hidden group animate-scale-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="relative overflow-hidden">
              {project.status === 'in-progress' && (
                <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                  Em Desenvolvimento
                </div>
              )}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-6 space-y-4">
              <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-muted text-foreground text-sm rounded-full font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 pt-4">
                {project.github && (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="flex-1 group/btn"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                      GitHub
                    </a>
                  </Button>
                )}
                {project.demo && (
                  <Button
                    asChild
                    size="sm"
                    className="flex-1 btn-primary group/btn"
                  >
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:translate-x-1 transition-transform" />
                      Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Projects;
