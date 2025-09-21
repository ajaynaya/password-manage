import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import PasswordItem from './components/PasswordItem'
import NoPasswordView from './components/NoPasswordView'
import './App.css'

class App extends Component {
  state = {
    website: '',
    username: '',
    password: '',
    showPassword: false,
    searchInput: '',
    passwordList: [],
  }

  onChangeWebsite = event => {
    this.setState({website: event.target.value})
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onChangeShowPassword = () => {
    this.setState(prevState => ({showPassword: !prevState.showPassword}))
  }

  onDeletePassword = id => {
    const {passwordList} = this.state
    const filteredList = passwordList.filter(each => each.id !== id)
    this.setState({passwordList: filteredList})
  }

  onSubmitForm = event => {
    event.preventDefault()
    const {website, username, password} = this.state
    if (website !== '' && username !== '' && password !== '') {
      const newPassword = {
        id: uuidv4(),
        website,
        username,
        password,
      }
      this.setState(prevState => ({
        passwordList: [...prevState.passwordList, newPassword],
        website: '',
        username: '',
        password: '',
      }))
    }
  }

  render() {
    const {
      website,
      username,
      password,
      passwordList,
      showPassword,
      searchInput,
    } = this.state
    const searchList = passwordList.filter(each =>
      each.website.toLowerCase().includes(searchInput.toLowerCase()),
    )
    return (
      <div className="main-container">
        <div className="logo-container">
          <img
            className="app-logo"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
            alt="app logo"
          />
        </div>
        <div className="bottom-first-container">
          <form onSubmit={this.onSubmitForm} className="form-container">
            <h1 className="form-heading">Add New Password</h1>
            <div className="icon-input-container">
              <div className="icon-container">
                <img
                  className="icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                  alt="website"
                />
              </div>

              <input
                onChange={this.onChangeWebsite}
                type="text"
                className="input"
                placeholder="Enter Website"
                value={website}
              />
            </div>
            <div className="icon-input-container">
              <div className="icon-container">
                <img
                  className="icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                  alt="username"
                />
              </div>
              <input
                onChange={this.onChangeUsername}
                placeholder="Enter Username"
                type="text"
                className="input"
                value={username}
              />
            </div>
            <div className="icon-input-container">
              <div className="icon-container">
                <img
                  className="icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                  alt="password"
                />
              </div>
              <input
                onChange={this.onChangePassword}
                placeholder="Enter Password"
                type="password"
                className="input"
                value={password}
              />
            </div>
            <div className="form-button-container">
              <button type="submit" className="add-btn">
                Add
              </button>
            </div>
          </form>
          <img
            className="bottom-first-img"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
          />
          <img
            className="bottom-first-sm-img"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
            alt="password manager"
          />
        </div>
        <div className="bottom-second-container">
          <div className="para-search-container">
            <div className="pass-count-container">
              <p className="ur-paswrd">You Passwords</p>
              <div className="count">
                <p>{searchList.length}</p>
              </div>
            </div>
            <div className="search-icon-container">
              <div className="search">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                  alt="search"
                  className="search-icon"
                />
              </div>
              <input
                onChange={this.onChangeSearchInput}
                type="search"
                className="search-input"
                placeholder="Search"
              />
            </div>
          </div>
          <hr />
          <div className="show-password-container">
            <input
              onChange={this.onChangeShowPassword}
              id="checkbox"
              type="checkbox"
              className="checkbox"
            />
            <label htmlFor="checkbox">Show Password</label>
          </div>
          {searchList.length > 0 ? (
            <ul className="pass-container">
              {searchList.map(each => (
                <PasswordItem
                  onDeletePassword={this.onDeletePassword}
                  showPassword={showPassword}
                  key={each.id}
                  passwordDetails={each}
                />
              ))}
            </ul>
          ) : (
            <NoPasswordView />
          )}
        </div>
      </div>
    )
  }
}

export default App
