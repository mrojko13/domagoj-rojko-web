
import { useState, useEffect } from "react";
import "../styles/blog.css";

function Blog() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://front6.edukacija.online/backend/wp-json/wp/v2/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error("Greška pri dohvaćanju objava:", err));
  }, []);

  return (
    <section className="blog-sekcija">
      <div className="container">

        <p className="nadnaslov">IZ SVIJETA GLAZBE I MEDIJA</p>

        <h2>Najnovije objave</h2>

        <p>
          Priče, susreti i zanimljivosti koje vrijedi podijeliti.
        </p>

        {/* ISTAKNUTA OBJAVA */}
        <article className="blog-istaknuto">
          <div className="blog-istaknuto-slika">
            <img
              src="/slike/galerija1.jpg"
              alt="Trenutak iz rada u medijima"
            />
          </div>

          <div className="blog-istaknuto-tekst">
            <span className="blog-kategorija">IZA KULISA</span>

            <h3>Iza mikrofona – priče koje ne stanu u emisiju</h3>

            <p>
              Pogled iza kulisa, zanimljivi trenuci i susreti
              koji čine rad u medijima posebnim.
            </p>

            <a href="#" className="blog-link">
              PROČITAJ VIŠE
            </a>
          </div>
        </article>

        {/* OSTALE OBJAVE */}
        <div className="blog-mreza">

          <article className="blog-kartica">
            <img
              src="/slike/galerija2.jpg"
              alt="Glazbeni susret"
            />

            <div className="blog-kartica-tekst">
              <span className="blog-kategorija">GLAZBA</span>

              <h3>Glazba koja povezuje ljude</h3>

              <p>
                O glazbi, izvođačima i trenucima koji ostaju u sjećanju.
              </p>

              <a href="#" className="blog-link">
                PROČITAJ VIŠE
              </a>
            </div>
          </article>

          <article className="blog-kartica">
            <img
              src="/slike/galerija3.jpg"
              alt="Susret i razgovor"
            />

            <div className="blog-kartica-tekst">
              <span className="blog-kategorija">INTERVJUI</span>

              <h3>Razgovori koji inspiriraju</h3>

              <p>
                Zanimljivi ljudi, njihove priče i iskustva koje rado dijele.
              </p>

              <a href="#" className="blog-link">
                PROČITAJ VIŠE
              </a>
            </div>
          </article>

          <article className="blog-kartica">
            <img
              src="/slike/galerija4.jpg"
              alt="Događanje i druženje"
            />

            <div className="blog-kartica-tekst">
              <span className="blog-kategorija">DOGAĐANJA</span>

              <h3>Susreti i događanja koja pamtimo</h3>

              <p>
                Zabilježeni trenuci s nastupa, susreta i posebnih događanja.
              </p>

              <a href="#" className="blog-link">
                PROČITAJ VIŠE
              </a>
            </div>
          </article>

        </div>

      </div>
    </section>
  );
}

export default Blog;
