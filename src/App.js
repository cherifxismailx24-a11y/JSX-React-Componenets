
import './App.css';
import Card from 'react-bootstrap/Card';
import Description from './Components/Description';
import Image from './Components/Image';
import Name from './Components/Name';
import Price from './Components/Price';

function App() {
  var n ="ismail"
  return (
    <div>
       <Card style={{ width: '18rem' }}>
      <Image/>
      <Card.Body>
        <Name/>
        <Card.Text>
          <Description/>
        </Card.Text>
        <Price/>
      </Card.Body>
    </Card> 

    {
       n === "" ? <h2>Hello there</h2> : <h2>Hello {n}</h2>
    }
    </div>
  );
}

export default App;
