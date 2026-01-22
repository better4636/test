import logo from './logo.svg';
import './App.css';
import {StepBackwardOutlined} from '@ant-design/icons'

function App() {
  const buttonNames = ['가', '나', '다', '라'];

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"

        >
          Learn React
        </a>
        {
          buttonNames.map((name) => {
            return <button onClick={() => alert(name)}>{name}</button>
          })
        }
          
        
      </header>
    </div>
  );
}

export default App;
