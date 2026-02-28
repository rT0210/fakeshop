import Button from "../button/Button"
import styles from "./card.module.css"

const Card = ({img, price, title}) => {
    return (
        <div className={styles.card}>
            <img className={styles.img} src={img} alt="" />
            <p className={styles.title}>{title}</p>
            <div className={styles.textButton}>
                <p className={styles.textPrice}>{price}</p>
                <Button />
            </div>
        </div>
    )
}
export default Card