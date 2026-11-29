import { useState } from 'react'

const roles = [
  { name: 'User', does: ['Books hostel rooms and apartments', 'Orders food and laundry', 'Rates services and raises complaints'] },
  { name: 'Owner', does: ['Lists properties and rooms', 'Reviews booking requests', 'Chats with renters and handles complaints'] },
  { name: 'Food provider', does: ['Manages the menu', 'Handles orders and subscriptions', 'Follows customer reviews'] },
  { name: 'Laundry provider', does: ['Manages laundry items', 'Handles normal and rush orders', 'Follows customer reviews'] },
  { name: 'Superadmin', does: ['Approves role applications', 'Manages users', 'Configures commission'] },
]

/** RentEase is about roles: choose one to see what it can do. */
export function RolesVisual() {
  const [active, setActive] = useState(0)
  const role = roles[active]

  return (
    <div className="visual roles">
      <ul className="roles__tabs" aria-label="Choose a role">
        {roles.map((item, index) => (
          <li key={item.name}>
            <button type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
              {item.name}
            </button>
          </li>
        ))}
      </ul>
      <div className="roles__panel" aria-live="polite">
        <strong>{role?.name}</strong>
        <ul key={active}>
          {role?.does.map((line, index) => (
            <li key={line} style={{ animationDelay: `${index * 80}ms` }}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
