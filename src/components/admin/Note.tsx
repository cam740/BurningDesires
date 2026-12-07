/** Small help text shown inside blocks whose content comes from Site settings. */
export function SettingsNote() {
  return (
    <p style={{ margin: '0 0 1rem', opacity: 0.7 }}>
      The address, opening hours, phone, email and social links shown here are edited in <strong>Site settings</strong>.
    </p>
  )
}

/** Help text inside the online estimate band block. */
export function EstimateNote() {
  return (
    <p style={{ margin: '0 0 1rem', opacity: 0.7 }}>
      The band shows the first question of the online estimate. Its wording, the full-screen questions and the form are edited in <strong>Online estimate</strong> (under Site).
    </p>
  )
}
