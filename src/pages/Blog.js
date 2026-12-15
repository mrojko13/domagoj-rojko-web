
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../styles/blog.css";

const API_URL =
  "https://front6.edukacija.online/backend/wp-json/wp/v2/posts";

const AUTHOR_NAME = "Mateja Rojko";

const MAP_CATEGORY_SLUG = "glazbena-karta-hrvatske";
const QUIZ_CATEGORY_SLUG = "glazbeni-kviz";

const FALLBACK_IMAGE = "/slike/galerija1.jpg";

/* =========================================
   POMOĆNE FUNKCIJE
========================================= */

function normalizeName(name) {
  return (name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function getAuthorName(post) {
  return post._embedded?.author?.[0]?.name || "";
}

function getCategories(post) {
  const terms = post._embedded?.["wp:term"]?.flat() || [];

  return terms.filter(
    (term) => term.taxonomy === "category"
  );
}

function hasCategory(post, slug) {
  return getCategories(post).some(
    (category) => category.slug === slug
  );
}

function getImage(post) {
  return (
    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    FALLBACK_IMAGE
  );
}

function getTitle(post) {
  return (
    post.title?.rendered?.replace(/<[^>]*>/g, "") ||
    "Bez naslova"
  );
}

/* =========================================
   UVOD BLOG STRANICE
========================================= */

function BlogUvod() {
  return (
    <header className="blog-uvod">
      <div className="container">
        <p className="nadnaslov">
          IZ SVIJETA GLAZBE
        </p>

        <h1>Blog</h1>

        <span
          className="blog-uvod-crta"
          aria-hidden="true"
        ></span>

        <p className="blog-uvodni-tekst">
          Dobro došli u prostor priča, glazbenih susreta i
          zanimljivosti iz svijeta radija, televizije i
          tradicijske glazbe. Ovdje možete pronaći osvrte,
          glazbene priče i sadržaje koji čuvaju uspomene te
          približavaju bogatstvo naše glazbene baštine.
        </p>
      </div>
    </header>
  );
}

/* =========================================
   KARTICE OBJAVA
========================================= */

function BlogCards({ posts }) {
  return (
    <div className="blog-mreza">
      {posts.map((post) => (
        <article
          className="blog-kartica blog-animacija"
          key={post.id}
        >
          <Link
            to={`/blog/${post.slug}`}
            className="blog-slika-link"
          >
            <img
              src={getImage(post)}
              alt={getTitle(post)}
              loading="lazy"
            />
          </Link>

          <div className="blog-kartica-tekst">
            <h3>
              <Link to={`/blog/${post.slug}`}>
                <span
                  dangerouslySetInnerHTML={{
                    __html:
                      post.title?.rendered || "Bez naslova",
                  }}
                />
              </Link>
            </h3>

            <Link
              to={`/blog/${post.slug}`}
              className="blog-link"
            >
              PROČITAJTE VIŠE
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

/* =========================================
   GLAVNA BLOG KOMPONENTA
========================================= */

function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* DOHVAĆANJE OBJAVA IZ WORDPRESSA */

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      try {
        const params = new URLSearchParams({
          status: "publish",
          per_page: "100",
          orderby: "date",
          order: "desc",
          _embed: "author,wp:term,wp:featuredmedia",
          _fields: "id,slug,title,excerpt,categories,_embedded,_links",
        });

        const response = await fetch(
          `${API_URL}?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            "Objave trenutačno nisu dostupne."
          );
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error(
            "WordPress nije vratio ispravan popis objava."
          );
        }

        const myPosts = data.filter(
          (post) =>
            normalizeName(getAuthorName(post)) ===
            normalizeName(AUTHOR_NAME)
        );

        setPosts(myPosts);
        setError("");
      } catch (err) {
        if (err.name === "AbortError") return;

        console.error(
          "Greška pri dohvaćanju objava:",
          err
        );

        setError(
          "Trenutačno nije moguće učitati članke. Pokušajte ponovno kasnije."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => controller.abort();
  }, []);

  /* ANIMACIJE PRI SKROLANJU */

  useEffect(() => {
    if (loading || error) return;

    const elementi = document.querySelectorAll(
      ".blog-animacija"
    );

    if (!("IntersectionObserver" in window)) {
      elementi.forEach((element) => {
        element.classList.add(
          "blog-animacija-vidljiva"
        );
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              "blog-animacija-vidljiva"
            );

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elementi.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [loading, error, posts]);

  /* STANJE UČITAVANJA */

  if (loading) {
    return (
      <>
      <Helmet>
  <title>Domagoj Rojko | Glazbeni blog</title>
  <meta
    name="description"
    content="Čitajte glazbene priče, zanimljivosti, edukativne tekstove i sadržaje o tamburici, hrvatskoj glazbenoj tradiciji, izvođačima i glazbenoj kulturi."
  />
</Helmet>
        <BlogUvod />

        <section className="blog-objave">
          <div className="container">
            <p className="blog-status">
              Učitavanje članaka...
            </p>
          </div>
        </section>
      </>
    );
  }

  /* STANJE POGREŠKE */

  if (error) {
    return (
      <>
      <Helmet>
  <title>Domagoj Rojko | Glazbeni blog</title>
  <meta
    name="description"
    content="Čitajte glazbene priče, zanimljivosti, edukativne tekstove i sadržaje o tamburici, hrvatskoj glazbenoj tradiciji, izvođačima i glazbenoj kulturi."
  />
</Helmet>
        <BlogUvod />

        <section className="blog-objave">
          <div className="container">
            <p className="blog-status blog-greska">
              {error}
            </p>
          </div>
        </section>
      </>
    );
  }

  /* RAZVRSTAVANJE OBJAVA */

  const mapPosts = posts.filter((post) =>
    hasCategory(post, MAP_CATEGORY_SLUG)
  );

  const quizPosts = posts.filter((post) =>
    hasCategory(post, QUIZ_CATEGORY_SLUG)
  );

  const regularPosts = posts.filter(
    (post) =>
      !hasCategory(post, MAP_CATEGORY_SLUG) &&
      !hasCategory(post, QUIZ_CATEGORY_SLUG)
  );

  const featuredPost = regularPosts[0];
  const otherPosts = regularPosts.slice(1);

  /* PRIKAZ BLOG STRANICE */

  return (
    <>

    <Helmet>
  <title>Domagoj Rojko | Glazbeni blog</title>
  <meta
    name="description"
    content="Čitajte glazbene priče, zanimljivosti, edukativne tekstove i sadržaje o tamburici, hrvatskoj glazbenoj tradiciji, izvođačima i glazbenoj kulturi."
  />
</Helmet>
      <BlogUvod />

      <section className="blog-objave">
        <div className="container">

          {/* NAJNOVIJE OBJAVE */}

          <div className="blog-naslov-sekcije blog-animacija">
            <h2>Najnovije objave</h2>

            <p>
              Priče, susreti i zanimljivosti koje vrijedi podijeliti.
            </p>
          </div>

          {featuredPost ? (
            <>
              {/* ISTAKNUTA OBJAVA */}

              <article className="blog-istaknuto blog-animacija">
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="blog-istaknuto-slika"
                >
                  <img
                    src={getImage(featuredPost)}
                    alt={getTitle(featuredPost)}
                    fetchPriority="high"
                  />
                </Link>

                <div className="blog-istaknuto-tekst">
                  <h3>
                    <Link to={`/blog/${featuredPost.slug}`}>
                      <span
                        dangerouslySetInnerHTML={{
                          __html:
                            featuredPost.title?.rendered ||
                            "Bez naslova",
                        }}
                      />
                    </Link>
                  </h3>

                  <div
                    className="blog-izvadak"
                    dangerouslySetInnerHTML={{
                      __html:
                        featuredPost.excerpt?.rendered || "",
                    }}
                  />

                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="blog-link"
                  >
                    PROČITAJTE VIŠE
                  </Link>
                </div>
              </article>

              {/* OSTALE OBJAVE */}

              {otherPosts.length > 0 && (
                <BlogCards posts={otherPosts} />
              )}
            </>
          ) : (
            <p className="blog-status">
              Trenutačno nema objavljenih članaka.
            </p>
          )}

          {/* GLAZBENA KARTA HRVATSKE */}

          <section className="blog-posebna-sekcija">
            <div className="blog-naslov-sekcije blog-animacija">
              <h2>Glazbena karta Hrvatske</h2>

              <p>
                Upoznajte glazbenu tradiciju hrvatskih krajeva,
                njihove instrumente, pjesme i običaje.
              </p>
            </div>

            {mapPosts.length > 0 ? (
              <BlogCards posts={mapPosts} />
            ) : (
              <p className="blog-status">
                Regionalni članci trenutačno nisu dostupni.
              </p>
            )}
          </section>

          {/* GLAZBENI KVIZ */}

          <section className="blog-posebna-sekcija blog-kviz-sekcija">
            <div className="blog-naslov-sekcije blog-animacija">
              <h2>Glazbeni kviz</h2>
            </div>

            <div className="blog-kviz-najava blog-animacija">
              <h3>
                Koliko poznajete narodnu glazbu i tamburu?
              </h3>

              <p>
                Odgovorite na 15 pitanja, osvojite bodove
                i otkrijte koliko dobro poznajete svijet
                tamburaške i narodne glazbe.
              </p>

              <div className="blog-kviz-info">
                15 pitanja <span>•</span> Bodovanje{" "}
                <span>•</span> Rezultati
              </div>

              <Link
                to="/kviz"
                className="blog-link blog-kviz-link"
              >
                POKRENITE KVIZ
              </Link>
            </div>

            {quizPosts.length > 0 && (
              <div className="blog-kviz-clanci">
                <div className="blog-naslov-sekcije blog-animacija">
                  <h2>Glazbene zanimljivosti</h2>
                </div>

                <BlogCards posts={quizPosts} />
              </div>
            )}
          </section>
        </div>
      </section>
    </>
  );
}

export default Blog;
