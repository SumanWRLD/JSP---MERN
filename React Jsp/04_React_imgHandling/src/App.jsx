import CardList from './Component/CardList';
import Navbar from './Component/Navbar';



function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-3">
        <div className="row ">
          <CardList />
        </div>
      </div>
    </>
  )
}

export default App;