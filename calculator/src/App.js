import logo from './logo.svg';
import './App.css';


function App() {
  function handleClick() {
    alert('You clicked me!');
  }
  return (
<div className = "calculator" >
  <div className="display">0</div>


  <div className="Buttons">
    <button onClick={handleClick}>1</button>
    <button>2</button>
    <button>3</button>
    <button>4</button>
    <button>5</button>
    <button>6</button>
    <button>7</button>
    <button>8</button>
    <button>9</button>
    <button>0</button>
    <button>+</button>
    <button>-</button>
    <button>/</button>
    <button>*</button>
  </div>

</div>
  );
}

export default App;
