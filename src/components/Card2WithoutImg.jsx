import {Card2} from "./Card2.jsx";

export const Card2WithoutImg = (props) => {

  return (
    <>
      <Card2>
        <div className="card-body">
          <h5 className="card-title">{props.cardTitle}</h5>
          <p className="card-text">{props.cardText}</p>
          <a href={props.btnHref} className="btn btn-primary">{props.btnText}</a>
        </div>
      </Card2>
    </>
  )
}