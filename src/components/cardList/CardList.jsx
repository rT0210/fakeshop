import { useEffect, useState } from "react";
import Card from "../card/Card";
import styles from "./cardList.module.css";

const CardList = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API = "https://fakestoreapi.com/products";

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        const res = await fetch(API);
        if (!res.ok) {
          throw new Error("не загрузились данные");
        }
        const data = await res.json();
        setData(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);
  console.log(data);
  return (
    <main className={styles.main}>
      <div className={styles.cardContainer}>
        {loading ? (
          <p>...Loading</p>
        ) : error ? (
          <p>{error.message}</p>
        ) : (
          data.map((item) => (
            <Card
              img={item.image}
              key={item.id}
              price={item.price}
              title={item.title}
            />
          ))
        )}
      </div>
    </main>
  );
};
export default CardList;
