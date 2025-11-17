import React from 'react'
import styles from './Nav.module.css'

const Nav = () => {
  return (
    <div className={styles.body}>
        <h2>Navigation Bar</h2>
        <button className={styles.btn}>
            Click Me
        </button>
    </div>
  )
}

export default Nav