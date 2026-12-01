import './Layout.scss';
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import Experience from './Experience';
import Projects from './Projects';
import Contact from './Contact';

const Layout = () => {
  return (
    <>
      <Navbar />
      <main className="app container-fluid">
        <Home />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  );
};

export default Layout;
