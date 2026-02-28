import styles from "./headerNav.module.css"

const HeaderNav = ({children}) => {
    return (
        <ul className={styles.nav}>
            {children}
        </ul>
    )
}
export default HeaderNav