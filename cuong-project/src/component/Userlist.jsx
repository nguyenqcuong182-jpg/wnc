import Clickme from './Clickme'
import User from './User'
import Usereffect from './Usereffect';
import EffectDemo from './UserState';
const images = import.meta.glob('../assets/*.jpg', { eager: true, as: 'url' })
const avatarList = Object.entries(images)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url)

const defaultAvatar = 'https://via.placeholder.com/100?text=No+Avatar'
const users = [
  { id: 1, avatar: avatarList[0] ?? defaultAvatar, fullName: 'Nguyễn Văn An', company: 'Công ty 8 tv' },
  { id: 2, avatar: avatarList[1] ?? defaultAvatar, fullName: 'Trần Thị Bích', company: 'Công ty 8 tv' },
  { id: 3, avatar: avatarList[2] ?? defaultAvatar, fullName: 'Lê Việt Hoàng', company: 'Công ty 8 tv' },
  { id: 4, avatar: avatarList[3] ?? defaultAvatar, fullName: 'Phạm Minh Châu', company: 'Công ty 8 tv' },
  { id: 5, avatar: avatarList[4] ?? defaultAvatar, fullName: 'Vũ Khánh Linh', company: 'Công ty 8 tv' },
  { id: 6, avatar: avatarList[5] ?? defaultAvatar, fullName: 'Phan Thuỷ Tiên', company: 'Công ty 8 tv' },
  { id: 7, avatar: avatarList[6] ?? defaultAvatar, fullName: 'Đặng Minh Tuấn', company: 'Công ty 8 tv' },
  { id: 8, avatar: avatarList[7] ?? defaultAvatar, fullName: 'Trịnh Phương', company: 'Công ty 8 tv' }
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
      <Clickme/>
      <Usereffect/>
      <EffectDemo/>
      </div>
    </section>
  )
}

export default UserList;