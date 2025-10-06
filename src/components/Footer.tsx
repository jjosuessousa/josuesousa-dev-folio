import { Heart, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 gradient-text">{'<JS />'}</h3>
            <p className="text-primary-foreground/80">
              Desenvolvedor em constante evolução, transformando ideias em realidade através do código.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Links Rápidos</h4>
            <ul className="space-y-2">
              {['Início', 'Sobre', 'Habilidades', 'Projetos', 'Contato'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Conecte-se</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/jjosuessousa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-primary-foreground/10 rounded-full hover:bg-accent transition-all duration-300 hover:scale-110"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/josue-pereira/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-primary-foreground/10 rounded-full hover:bg-accent transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:jsousa55@yahoo.com.br"
                className="p-3 bg-primary-foreground/10 rounded-full hover:bg-accent transition-all duration-300 hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-primary-foreground/80 flex items-center justify-center gap-2 flex-wrap">
            © {currentYear} Josué Sousa • Desenvolvedor em constante evolução
            <Heart className="w-4 h-4 text-accent inline-block animate-pulse" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
