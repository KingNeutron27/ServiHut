import { useState } from 'react'

function UserTypeToggle({ onUserTypeChange, className = "" }) {
  const [activeType, setActiveType] = useState('client')

  const handleToggle = (type) => {
    setActiveType(type)
    if (onUserTypeChange) {
      onUserTypeChange(type)
    }
  }
  
  return (
    <div className={`user-type-toggle ${className}`}>
      <button 
        type="button"
        onClick={() => handleToggle('provider')}
        className={`toggle-btn ${activeType === 'provider' ? 'active' : ''}`}
      >
        Service Provider
      </button>
      <button 
        type="button"
        onClick={() => handleToggle('client')}
        className={`toggle-btn ${activeType === 'client' ? 'active' : ''}`}
      >
        Client
      </button>
    </div>
  )
}

export default UserTypeToggle