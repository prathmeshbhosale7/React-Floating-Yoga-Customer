import './App.css';
import FloatCustomer from './Components/FloatCustomer';
import Gallery from './Components/Gallery';
import Hero from './Components/Hero';
import Navbar from './Components/Navbar';

function App() {
  return (
    <div className="App">
      <>
        <Navbar/>
        <Hero/>
        <Gallery/>
        <FloatCustomer/>
      </>
    </div>
  );
}

export default App;
