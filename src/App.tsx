import { useState, useEffect, MouseEvent } from 'react';
import { Globe, MessageCircle, Youtube, Instagram, Briefcase, Moon, Sun, Facebook } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const links = [
    { title: 'Visit My Website', icon: Globe, url: '#', color: 'text-cyan-500', bgDark: 'bg-cyan-500/10 group-hover:bg-cyan-500/20', bgLight: 'bg-cyan-100 group-hover:bg-cyan-200' },
    { title: 'WhatsApp Me', icon: MessageCircle, url: '#', color: 'text-green-500', bgDark: 'bg-green-500/10 group-hover:bg-green-500/20', bgLight: 'bg-green-100 group-hover:bg-green-200' },
    { title: 'YouTube Channel', icon: Youtube, url: '#', color: 'text-red-500', bgDark: 'bg-red-500/10 group-hover:bg-red-500/20', bgLight: 'bg-red-100 group-hover:bg-red-200' },
    { title: 'Instagram Profile', icon: Instagram, url: '#', color: 'text-pink-500', bgDark: 'bg-pink-500/10 group-hover:bg-pink-500/20', bgLight: 'bg-pink-100 group-hover:bg-pink-200' },
    { title: 'Facebook Profile', icon: Facebook, url: '#', color: 'text-blue-500', bgDark: 'bg-blue-500/10 group-hover:bg-blue-500/20', bgLight: 'bg-blue-100 group-hover:bg-blue-200' },
    { title: 'My Portfolio', icon: Briefcase, url: '#', color: 'text-purple-500', bgDark: 'bg-purple-500/10 group-hover:bg-purple-500/20', bgLight: 'bg-purple-100 group-hover:bg-purple-200' },
  ];

  // Ripple effect handler
  const createRipple = (event: MouseEvent<HTMLAnchorElement>) => {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 flex items-center justify-center p-4 sm:p-8 relative overflow-hidden ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      {/* Background glowing blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className={`absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full mix-blend-multiply filter blur-[100px] opacity-50 animate-blob ${isDark ? 'bg-purple-600' : 'bg-purple-300'}`}></div>
        <div className={`absolute top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full mix-blend-multiply filter blur-[100px] opacity-50 animate-blob animation-delay-2000 ${isDark ? 'bg-blue-600' : 'bg-blue-300'}`}></div>
        <div className={`absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] rounded-full mix-blend-multiply filter blur-[100px] opacity-50 animate-blob animation-delay-4000 ${isDark ? 'bg-indigo-600' : 'bg-indigo-300'}`}></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`relative w-full max-w-md mx-auto rounded-3xl p-8 backdrop-blur-xl border shadow-2xl z-10 
          ${isDark 
            ? 'bg-white/5 border-white/10 shadow-black/50 text-white' 
            : 'bg-white/60 border-white/40 shadow-purple-900/10 text-gray-900'
          }`}
      >
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className={`absolute top-6 right-6 p-2 rounded-full transition-colors duration-300 
            ${isDark ? 'bg-white/10 hover:bg-white/20 text-yellow-300' : 'bg-black/5 hover:bg-black/10 text-gray-700'}`}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Profile Section */}
        <div className="flex flex-col items-center text-center mb-8 mt-4">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className={`relative w-28 h-28 rounded-full p-1 mb-4 ${isDark ? 'bg-gradient-to-tr from-purple-500 to-blue-500' : 'bg-gradient-to-tr from-purple-400 to-blue-400'}`}
          >
            <img 
              src="https://picsum.photos/seed/asifkhan/200/200" 
              alt="Asif Khan" 
              className="w-full h-full object-cover rounded-full border-4 border-transparent bg-clip-padding"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 rounded-full shadow-[0_0_20px_rgba(168,85,247,0.4)] pointer-events-none"></div>
          </motion.div>
          
          <h1 className="text-3xl font-bold tracking-tight mb-1">Asif Khan</h1>
          <h2 className={`text-sm font-medium mb-3 ${isDark ? 'text-purple-300' : 'text-purple-600'}`}>
            Digital Marketer | Social Media Expert 🚀
          </h2>
          <p className={`text-sm leading-relaxed max-w-[280px] ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            "Helping brands grow online with powerful strategies."
          </p>
        </div>

        {/* Links Section */}
        <div className="flex flex-col gap-4 mb-8">
          {links.map((link, index) => (
            <motion.a
              key={link.title}
              href={link.url}
              onClick={createRipple}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`relative overflow-hidden flex items-center p-4 rounded-2xl transition-all duration-300 group
                ${isDark 
                  ? 'bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 shadow-[0_4px_14px_0_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(168,85,247,0.2)]' 
                  : 'bg-white/80 hover:bg-white border border-white hover:border-purple-200 shadow-sm hover:shadow-md'
                }`}
            >
              <div className={`flex items-center justify-center w-10 h-10 rounded-full mr-4 transition-colors duration-300
                ${isDark ? link.bgDark : link.bgLight} ${link.color}`}>
                <link.icon size={20} />
              </div>
              <span className="font-semibold tracking-wide">{link.title}</span>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className={`text-xs font-medium tracking-wider uppercase ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            © 2026 Asif Khan
          </p>
        </div>
      </motion.div>
    </div>
  );
}
