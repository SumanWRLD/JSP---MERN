import Navbar from './Component/Navbar';
import Card from './Component/Card';
import 'bootstrap/dist/css/bootstrap.min.css'
import Home from './Component/Home';
import './index.css';
import CardList from './Component/CardList';


function App() {
  return (
    <>
      <Navbar />
      <Home />
      <div className="container mt-3">
        <div className="row ">
          <CardList />
        </div>
      </div>
    </>
  )
}

export default App;