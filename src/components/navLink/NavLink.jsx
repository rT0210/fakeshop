import styles from "./navLink.module.css"

const NavLink = ({ children }) => {
  return (
    <li className={styles.li}>
      <a className={styles.a} href="">{children}</a>
    </li>
  );
};
export default NavLink;
