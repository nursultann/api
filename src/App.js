// import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Main from './pages/main';
import Edit from './pages/edit';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Main/>} />
          <Route path='/edit/:id' element={<Edit/>} />
          
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
