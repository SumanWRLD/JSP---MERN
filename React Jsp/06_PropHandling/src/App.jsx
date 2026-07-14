import CardList from './Component/CardList';
import Navbar from './Component/Navbar';


function App() {
  return (
    <>
      <Navbar />
      <div className="container-fluid mt-3">
        <CardList />
      </div>
    </>
  )
}

export default App;