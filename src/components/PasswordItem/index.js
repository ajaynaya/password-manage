import './index.css'

const PasswordItem = props => {
  const {passwordDetails, showPassword, onDeletePassword} = props
  const {id, website, username, password} = passwordDetails

  const onClickDelete = () => {
    onDeletePassword(id)
  }

  return (
    <li className="list-item">
      <div className="initial">
        <p>{website[0].toUpperCase()}</p>
      </div>
      <div className="text-container">
        <p className="website">{website}</p>
        <p className="username">{username}</p>
        {showPassword ? (
          <p className="password">{password}</p>
        ) : (
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
            alt="star"
            className="stars"
          />
        )}
      </div>
      <button onClick={onClickDelete} className="dlt-btn" type="button">
        <img
          className="delete-icon"
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png "
          alt="delete"
        />
      </button>
    </li>
  )
}

export default PasswordItem
