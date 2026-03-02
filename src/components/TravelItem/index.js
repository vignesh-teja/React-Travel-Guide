import './index.css'

const TravelItem = props => {
  const {travelDetails} = props
  const {name, imageUrl, description} = travelDetails

  return (
    <li className="individual-travel-item">
      <img src={imageUrl} alt={name} className="travel-img" />
      <h1 className="destination">{name}</h1>
      <p className="desc">{description}</p>
    </li>
  )
}

export default TravelItem
