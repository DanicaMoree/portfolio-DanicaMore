import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import About from './components/About/About.jsx';
import Projects from './components/Projects/Projects.jsx';
import Contact from './components/Contact/Contact.jsx';
import AnimatedContent from './components/AnimatedContent/AnimatedContent.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
       <AnimatedContent distance={60} duration={0.8}>
         <About />
       </AnimatedContent>

       <AnimatedContent distance={60} duration={0.8}>
         <Projects />
       </AnimatedContent>

       <AnimatedContent distance={60} duration={0.8}>
         <Contact />
       </AnimatedContent>
      </main>
    </>
  );
}