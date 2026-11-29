const roles = [
  { name: 'User', does: 'Books rooms and orders services' },
  { name: 'Owner', does: 'Lists hostels and apartments' },
  { name: 'Food provider', does: 'Runs menus and subscriptions' },
  { name: 'Laundry provider', does: 'Schedules pickup and return' },
  { name: 'Superadmin', does: 'Approves roles and sets commission' },
]

/** RentEase is about roles, so the roles are the picture. */
export function RolesVisual() {
  return (
    <div className="visual visual--roles">
      <ul>
        {roles.map((role, index) => (
          <li key={role.name} style={{ marginLeft: `${index * 6}%` }}>
            <strong>{role.name}</strong>
            <span>{role.does}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
