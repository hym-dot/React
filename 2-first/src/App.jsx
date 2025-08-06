import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Section from './components/Section'
import Nav from './components/Nav'
import Aside from './components/Aside'
import Article from './components/Article'



function App() {

  return (
     <div>
      <Header />
      <Nav />
      <div className='content'>
        <div className='left'>

          <Section />
          <Article />
        </div>
        <Aside />
      </div>
      <Footer />
    </div>
  )
}
export default App
