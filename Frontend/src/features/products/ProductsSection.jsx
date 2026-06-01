import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { axiosInstanceProducts } from "../../shared/api/axios";
import axios from "axios";
import styles from "./ProductsSection.module.css";

export default function ProductsSection() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const viewportRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    axiosInstanceProducts
      .get("/products", { signal: controller.signal })
      .then((response) => {
        setProducts(response.data);
        setStatus("ready");
      })
      .catch((error) => {
        if (!axios.isCancel(error)) {
          setStatus("error");
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  const scrollBy = (dir) => {
    const el = viewportRef.current;
    if (!el) return;
    const card = el.querySelector(`.${styles.card}`);
    const step = card
      ? card.getBoundingClientRect().width + 16
      : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="products" className={styles.section}>
      <div className={styles.head}>
        <div>
          <h2 className={styles.title}>Products catalog</h2>
          <p className={styles.sub}>A featured selection from the store.</p>
        </div>
        <div className={styles.nav}>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => scrollBy(-1)}
            aria-label="Previous"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => scrollBy(1)}
            aria-label="Next"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {status === "loading" && (
        <div className={styles.state}>Loading products…</div>
      )}
      {status === "error" && (
        <div className={`${styles.state} ${styles.error}`}>
          The products could not be loaded.
        </div>
      )}

      {status === "ready" && (
        <div ref={viewportRef} className={styles.viewport}>
          <div className={styles.track}>
            {products.map((p) => (
              <article key={p.id} className={styles.card}>
                <div className={styles.imgWrap}>
                  <img
                    className={styles.img}
                    src={p.image}
                    alt={p.title || "Product image"}
                    loading="lazy"
                  />
                </div>
                <div className={styles.body}>
                  <span className={styles.category}>{p.category || ""}</span>
                  <h3 className={styles.name}>{p.title || ""}</h3>
                  <p className={styles.desc}>{p.description || ""}</p>
                </div>
                <div className={styles.foot}>
                  <span className={styles.price}>
                    ${typeof p.price === "number" ? p.price.toFixed(2) : "0.00"}
                  </span>
                  <span className={styles.rating}>
                    <Star
                      size={12}
                      className={styles.star}
                      fill="currentColor"
                    />
                    {p.rating?.rate ?? 0} ({p.rating?.count ?? 0})
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
