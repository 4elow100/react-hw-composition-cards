import './App.css'
import {CardWithImg} from "./components/CardWithImg.jsx";
import {CardWithoutImg} from "./components/CardWithoutImg.jsx";
import {Card2WithImg} from "./components/Card2WithImg.jsx";
import {Card2WithoutImg} from "./components/Card2WithoutImg.jsx";

function App() {
  const props1 = {
    imgSrc: "https://imgholder.ru/286x180/8493a8/adb9ca&text=IMAGE+CAP&font=kelson",
    imgPos: "top",
    imgAlt: "Card Image",
    cardTitle: "Card title",
    cardText: "Some quick example text to build on the card title and make up the bulk of the card's content.",
    btnHref: "#",
    btnText: "Go somewhere"
  }

  const props2 = {
    cardTitle: "Special title treatment",
    cardText: "With supporting text below as a natural lead-in to additional content.",
    btnHref: "#",
    btnText: "Go somewhere"
  }

  return (
    <div className="app">
      <CardWithImg {...props1} />
      <span style={{display: "block", height: "20px"}} />
      <CardWithoutImg {...props2} />
      <span style={{display: "block", height: "20px"}} />
      <Card2WithImg {...props1} />
      <span style={{display: "block", height: "20px"}} />
      <Card2WithoutImg {...props2} />
    </div>
  )
}

export default App
