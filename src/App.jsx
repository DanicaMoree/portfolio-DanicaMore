import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import About from './components/About/About.jsx';
import Projects from './components/Projects/Projects.jsx';
import Contact from './components/Contact/Contact.jsx';
import AnimatedContent from './components/AnimatedContent/AnimatedContent.jsx';
import ShapeGrid from './components/ShapeGrid/ShapeGrid.jsx';

export default function App() {
  return (
    <>
      <div className="background" aria-hidden="true">
        <ShapeGrid shape="square" direction="diagonal" speed={0.3} lineColor="#3a2a50" />
      </div>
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