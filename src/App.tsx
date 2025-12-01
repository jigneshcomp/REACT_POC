
import { BrowserRouter, Routes,Route } from 'react-router-dom';
import './App.css';
import ResortAmenitySearchWidget from './Components/ResortAmenitySearchWidget';
import BookAmenities from './Components/BookAmenities';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<ResortAmenitySearchWidget />} />
        <Route path="/book-amenities/:id" element={<BookAmenities/>}/>
      </Routes>
      </BrowserRouter>
         
    </div>
  );
}

export default App;
