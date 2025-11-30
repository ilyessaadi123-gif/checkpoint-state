import { Component } from 'react'
import './App.css'

class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      person: {
        fullName: 'ilyes',
        bio: 'Full-stack developer with a passion for building user-centered apps.',
        imgSrc: 'https://scontent.ftun1-2.fna.fbcdn.net/v/t39.30808-1/495377867_1775967829944338_5922943451555842501_n.jpg?stp=cp6_dst-jpg_s200x200_tt6&_nc_cat=103&ccb=1-7&_nc_sid=e99d92&_nc_ohc=qnsm_RBCtM0Q7kNvwEwVZ5v&_nc_oc=AdnTJDc4i55ISC3wDPa6jLDzqTdgv-UJUpKF74UZOMzMqTdfRYvLBEa1VFB5BSpi66g&_nc_zt=24&_nc_ht=scontent.ftun1-2.fna&_nc_gid=25UzwPzsS0CMOw8p9_APYA&oh=00_AfiT9xN11LLo9iEYDYhy_G-XN4uZn8xaRFMvcgLwM0PbTg&oe=691937B5',
        profession: 'Software Engineer'
      },
      shows: false,
      elapsedSeconds: 0
    }
    this.timer = null
  }

  componentDidMount() {
    this.mountTime = Date.now()
    this.timer = setInterval(() => {
      this.setState({
        elapsedSeconds: Math.floor((Date.now() - this.mountTime) / 1000)
      })
    }, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.timer)
  }

  toggleShow = () => {
    this.setState(prev => ({ shows: !prev.shows }))
  }

  render() {
    const { person, shows, elapsedSeconds } = this.state

    return (
      <>
        <div className="App">
          <button onClick={this.toggleShow}>{shows ? 'Hide' : 'Show'} Profile</button>

          <div style={{ marginTop: 8 }}>Time since mount: {elapsedSeconds}s</div>

          {shows && (
            <div className="profile" style={{ marginTop: 12 }}>
              <img src={person.imgSrc} alt={person.fullName} style={{ width: 150, height: 150 }} />
              <h2>{person.fullName}</h2>
              <p>{person.bio}</p>
              <p><strong>Profession:</strong> {person.profession}</p>
            </div>
          )}
        </div>
      </>
    )
  }
}

export default App
