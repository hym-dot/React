import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Main from './components/Main'
import Aside from './components/Aside'



function App() {
  return (
    <div className="wrapper">
      <Header />
      <div className="content">
        <Aside />
        <Main />
      </div>
      <Footer />
    </div>
  );
}

export default App
