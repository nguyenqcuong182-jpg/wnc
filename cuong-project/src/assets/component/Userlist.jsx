import User from './User'

const users = [
  { id: 1, avatar: 'https://i.pravatar.cc/150?img=10', fullName: 'Nguyễn Văn An', company: 'Công ty ABC' },
  { id: 2, avatar: 'https://i.pravatar.cc/150?img=11', fullName: 'Trần Thị Bích', company: 'Công ty DEF' },
  { id: 3, avatar: 'https://i.pravatar.cc/150?img=12', fullName: 'Lê Hoàng', company: 'Công ty GHI' },
  { id: 4, avatar: 'https://i.pravatar.cc/150?img=13', fullName: 'Phạm Minh Châu', company: 'Công ty JKL' },
  { id: 5, avatar: 'https://i.pravatar.cc/150?img=14', fullName: 'Vũ Khánh Linh', company: 'Công ty MNO' },
  { id: 6, avatar: 'https://i.pravatar.cc/150?img=16', fullName: 'Phan Thuỷ Tiên', company: 'Công ty STU' },
  { id: 7, avatar: 'https://i.pravatar.cc/150?img=17', fullName: 'Đặng Minh Tuấn', company: 'Công ty VWX' },
  { id: 8, avatar: 'https://i.pravatar.cc/150?img=18', fullName: 'Trịnh Phương', company: 'Công ty YZ' }
]

function UserList() {
  return (
    <section className="user-list-section">
      <h1>Danh sách người dùng</h1>
      <div className="user-list">
        {users.map((user) => (
          <User
            key={user.id}
            avatar={user.avatar}
            fullName={user.fullName}
            company={user.company}
          />
        ))}
      </div>
    </section>
  )
}

export default UserList
