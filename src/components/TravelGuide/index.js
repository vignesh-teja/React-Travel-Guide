import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import TravelItem from '../TravelItem'
import './index.css'

class TravelGuide extends Component {
  state = {
    travelData: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getTravelItems()
  }

  getTravelItems = async () => {
    const response = await fetch('https://apis.ccbp.in/tg/packages')
    const data = await response.json()
    console.log(data)
    const updatedData = data.packages.map(eachItem => ({
      id: eachItem.id,
      name: eachItem.name,
      imageUrl: eachItem.image_url,
      description: eachItem.description,
    }))
    console.log(updatedData)
    this.setState({
      travelData: updatedData,
      isLoading: false,
    })
  }

  render() {
    const {isLoading, travelData} = this.state
    return (
      <div className="bg-container">
        <h1 className="heading">Travel Guide</h1>
        {isLoading ? (
          <div data-testid="loader" className="loader">
            <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
          </div>
        ) : (
          <ul className="travel-items-ul">
            {travelData.map(eachItem => (
              <TravelItem travelDetails={eachItem} key={eachItem.id} />
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default TravelGuide
