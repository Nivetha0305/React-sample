// import logo from './logo.svg';
import './App.css';
import Header from './component/Header';
import Navigation from './component/Navigation';
import Content from './component/Content';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <div>
      <Header />
      <Content />
      <Navigation/>
      
      {/* <Routes>
       <Route path='/header' element={<Header/>}/>
  </Routes> */}
    </div>
  );
}

export default App;
