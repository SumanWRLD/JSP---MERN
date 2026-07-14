import EventHandle from './Component/EventHandle';
import Navbar from './Component/Navbar';


function App() {
  return (
    <>
      <Navbar />
      <div className="container-fluid mt-3">
        <EventHandle />
      </div>
    </>
  )
}

export default App;