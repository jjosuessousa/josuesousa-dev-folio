import { Rocket, Users, Lightbulb } from 'lucide-react';
import { Card } from '@/components/ui/card';

const About = () => {
  const highlights = [
    {
      icon: Rocket,
      title: 'Rápido Aprendizado',
      description: 'Facilidade em absorver novas tecnologias e metodologias',
    },
    {
      icon: Users,
      title: 'Espírito Colaborativo',
      description: 'Trabalho em equipe e comunicação efetiva',
    },
    {
      icon: Lightbulb,
      title: 'Backend & Mobile',
      description: 'Interesse especial em desenvolvimento backend e mobile',
    },
  ];

  return (
    <section id="sobre" className="section-container bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="section-title">
            Sobre <span className="gradient-text">Mim</span>
          </h2>
          <p className="section-subtitle">Conheça mais sobre minha jornada</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6 animate-fade-in">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Sou estudante de <span className="font-semibold text-foreground">Análise e Desenvolvimento de Sistemas</span>, 
              com formação técnica em TI. Tenho experiência prática em desenvolvimento de aplicações web 
              com <span className="font-semibold text-foreground">PHP, MySQL e JavaScript</span>, além de projetos 
              com <span className="font-semibold text-foreground">Java e Python</span>.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Busco oportunidades como desenvolvedor júnior para aplicar e aprimorar minhas habilidades 
              em ambientes colaborativos, contribuindo com soluções tecnológicas inovadoras e eficientes.
            </p>

            {/* Education */}
            <div className="pt-6 space-y-4">
              <h3 className="text-2xl font-bold text-foreground">Formação Acadêmica</h3>
              <div className="space-y-3">
                <div className="border-l-4 border-accent pl-4">
                  <h4 className="font-semibold text-foreground">
                    Tecnólogo em Análise e Desenvolvimento de Sistemas
                  </h4>
                  <p className="text-muted-foreground">UNINORTE • Conclusão em Dezembro/2025</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-foreground">Técnico em TI</h4>
                  <p className="text-muted-foreground">Senac Porto Velho • Conclusão em Novembro/2025</p>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights Cards */}
          <div className="grid gap-6 animate-scale-in">
            {highlights.map((item, index) => (
              <Card
                key={index}
                className="card-tech flex items-start gap-4 group"
              >
                <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-foreground mb-1">
                    {item.title}
                  </h4>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
