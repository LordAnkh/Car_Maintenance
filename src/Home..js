import logo from './logo.svg';
import './App.css';
import informationCenter from './Tracker.js'

export default function HomeNav() {
  return (
    <div className="app-container">
      <h1 className="title">Title</h1>
      <img src={logo} alt="App Logo" className="app-logo" />
      <MyButton/>
    </div>
  );
}

function MyButton() {
  function handleClick() {
   <informationCenter/>
  }
  return (
    <button className="app-button" onClick={handleClick}>
      Start
    </button>
    
  );
}