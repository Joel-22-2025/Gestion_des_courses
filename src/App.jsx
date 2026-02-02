import './App.css';
import Navbar from './Navbar';
import Home from './Home';
import Ajouter from './Ajouter';
import BlogDetails from './BlogDetails';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 

function App() {

  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="contenu">
           {/* <Route path={'/add'} element={<Add/>} /> */}
          <Routes>
            <Route exact path='/' element={<Home />} />
            <Route path='/ajouter' element={<Ajouter />} />
            <Route path='/blogs/:id' element={<BlogDetails />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
