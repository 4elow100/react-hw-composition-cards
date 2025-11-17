export const Card = (props) => {
  return (
    <>
      <div className="card" style={ {width: "18rem"} }>
        {props.imgSrc && <img src={props.imgSrc} className={`card-img-${props.imgPos}`} alt={props.imgAlt}/>}
        <div className="card-body">
          <h5 className="card-title">{props.cardTitle}</h5>
          <p className="card-text">{props.cardText}</p>
          <a href={props.btnHref} className="btn btn-primary">{props.btnText}</a>
        </div>
      </div>
    </>
  )
}