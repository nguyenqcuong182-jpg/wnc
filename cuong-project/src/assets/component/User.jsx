function User({ avatar, fullName, company }) {
  return (
    <article className="user-card">
      <img className="user-avatar" src={avatar} alt={`${fullName} avatar`} />
      <div className="user-info">
        <h2>{fullName}</h2>
        <p>{company}</p>
      </div>
      <button
        type="button"
        className="user-button"
        onClick={() => alert(`Xem chi tiết: ${fullName}`)}
      >
        Xem chi tiết
      </button>
    </article>
  )
}

export default User
