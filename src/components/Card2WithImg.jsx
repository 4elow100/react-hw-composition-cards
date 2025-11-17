import {Card2} from "./Card2.jsx";

export const Card2WithImg = (props) => {

  return (
    <>
      <Card2>
        <img src={props.imgSrc} className={`card-img-${props.imgPos}`} alt={props.imgAlt}/>
        <div className="card-body">
          <h5 className="card-title">{props.cardTitle}</h5>
          <p className="card-text">{props.cardText}</p>
          <a href={props.btnHref} className="btn btn-primary">{props.btnText}</a>
        </div>
      </Card2>
    </>
  )
}