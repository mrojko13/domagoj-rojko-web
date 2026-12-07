
import { useState, useEffect } from "react";
import "../styles/blog.css";
import { Link } from "react-router-dom";

const API_URL =
  "https://front6.edukacija.online/backend/wp-json/wp/v2/posts";

const AUTHOR_NAME = "Mateja Rojko";

const MAP_CATEGORY_SLUG = "glazbena-karta-hrvatske";
const QUIZ_CATEGORY_SLUG = "glazbeni-kviz";

function normalizeName(name) {
  return (name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function getCategories(post) {
  const terms = post._embedded?.["wp:term"]?.flat() || [];

  return terms.filter((term) => term.taxonomy === "category");
}

function hasCategory(post, slug) {
  return getCategories(post).some(
    (category) => category.slug === slug
  );
}

function getCategory(post) {
  return getCategories(post)[0]?.name || "Glazba";
}

function getImage(post) {
  return (
    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    "/slike/galerija1.jpg"
  );
}

function getTitle(post) {
  return post.title?.rendered?.replace(/<[^>]*>/g, "") || "Bez naslova";
}

function BlogCards({ posts }) {
  return (
    <div className="blog-mreza">
      {posts.map((post) => (
        <article className="blog-kartica" key={post.id}>
          <Link
            to={`/blog/${post.slug}`}
            className="blog-slika-link"
          >
            <img
              src={getImage(post)}
              alt={getTitle(post)}
            />
          </Link>

          <div className="blog-kartica-tekst">
            <span className="blog-kategorija">
              {getCategory(post)}
            </span>

            <h3>
              <Link to={`/blog/${post.slug}`}>
                <span
                  dangerouslySetInnerHTML={{
                    __html: post.title.rendered,
                  }}
                />
              </Link>
            </h3>

            <div
              className="blog-izvadak"
              dangerouslySetInnerHTML={{
                __html: post.excerpt?.rendered || "",
              }}
            />

            <Link
              to={`/blog/${post.slug}`}
              className="blog-link"
            >
              PROČITAJ VIŠE
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}?_embed&per_page=100&orderby=date&order=desc`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Objave trenutačno nisu dostupne.");
        }

        return res.json();
      })
      .then((data) => {
        const myPosts = data.filter((post) => {
          const authorName = post._embedded?.author?.[0]?.name;

          return (
            normalizeName(authorName) === normalizeName(AUTHOR_NAME)
          );
        });

        setPosts(myPosts);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Greška pri dohvaćanju objava:", err);
        setError(
          "Trenutačno nije moguće učitati članke. Pokušajte ponovno kasnije."
        );
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="blog-objave">
        <div className="container">
          <p className="blog-status">Učitavanje članaka...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="blog-objave">
        <div className="container">
          <p className="blog-status">{error}</p>
        </div>
      </section>
    );
  }

  // Članci razvrstani prema WordPress kategorijama
  const mapPosts = posts.filter((post) =>
    hasCategory(post, MAP_CATEGORY_SLUG)
  );

  const quizPosts = posts.filter((post) =>
    hasCategory(post, QUIZ_CATEGORY_SLUG)
  );

  // Redovni blog ne prikazuje članke karte i kviza
  const regularPosts = posts.filter(
    (post) =>
      !hasCategory(post, MAP_CATEGORY_SLUG) &&
      !hasCategory(post, QUIZ_CATEGORY_SLUG)
  );

  const featuredPost = regularPosts[0];
  const otherPosts = regularPosts.slice(1);

  return (
    <section className="blog-objave">
      <div className="container">

        {/* PRVA CJELINA – REDOVNI BLOG */}
        <div className="blog-naslov-sekcije">
          <p className="nadnaslov">IZ SVIJETA GLAZBE I MEDIJA</p>

          <h2>Najnovije objave</h2>

          <p>
            Priče, susreti i zanimljivosti koje vrijedi podijeliti.
          </p>
        </div>

        {regularPosts.length === 0 ? (
          <p className="blog-status">
            Trenutačno nema objavljenih članaka.
          </p>
        ) : (
          <>
            {/* ISTAKNUTA OBJAVA */}
            <article className="blog-istaknuto">
              <Link
                to={`/blog/${featuredPost.slug}`}
                className="blog-slika-link"
              >
                <div className="blog-istaknuto-slika">
                  <img
                    src={getImage(featuredPost)}
                    alt={getTitle(featuredPost)}
                  />
                </div>
              </Link>

              <div className="blog-istaknuto-tekst">
                <span className="blog-kategorija">
                  {getCategory(featuredPost)}
                </span>

                <h3>
                  <Link to={`/blog/${featuredPost.slug}`}>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: featuredPost.title.rendered,
                      }}
                    />
                  </Link>
                </h3>

                <div
                  className="blog-izvadak"
                  dangerouslySetInnerHTML={{
                    __html: featuredPost.excerpt?.rendered || "",
                  }}
                />

                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="blog-link"
                >
                  PROČITAJ VIŠE
                </Link>
              </div>
            </article>

            {/* OSTALE BLOG OBJAVE */}
            {otherPosts.length > 0 && (
              <BlogCards posts={otherPosts} />
            )}
          </>
        )}

        {/* DRUGA CJELINA – GLAZBENA KARTA HRVATSKE */}
        <div className="blog-posebna-sekcija">
          <div className="blog-naslov-sekcije">
            <p className="nadnaslov">GLAZBENA BAŠTINA</p>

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
        </div>

        {/* TREĆA CJELINA – GLAZBENI KVIZ */}
        <div className="blog-posebna-sekcija">
          <div className="blog-naslov-sekcije">
            <p className="nadnaslov">UČI I PROVJERI ZNANJE</p>

            <h2>Glazbeni kviz</h2>

            <p>
              Koliko poznajete glazbu, njezinu povijest,
              instrumente i zanimljivosti? Otkrijte kroz
              edukativne tekstove i glazbeni kviz.
            </p>
          </div>

          {quizPosts.length > 0 ? (
            <BlogCards posts={quizPosts} />
          ) : (
            <p className="blog-status">
              Uskoro donosimo zanimljive glazbene teme,
              pitanja i izazove za sve ljubitelje glazbe.
            </p>
          )}
        </div>

      </div>
    </section>
  );
}

export default Blog;
