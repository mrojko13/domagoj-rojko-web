
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Kviz from "./Kviz";
import "../styles/blog.css";

const API_URL =
  "https://front6.edukacija.online/backend/wp-json/wp/v2/posts";

const AUTHOR_NAME = "Mateja Rojko";

const MAP_CATEGORY_SLUG = "glazbena-karta-hrvatske";
const QUIZ_CATEGORY_SLUG = "glazbeni-kviz";

const FALLBACK_IMAGE = "/slike/galerija1.jpg";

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

  return terms.filter((term) => term.taxonomy === "category");
}

function hasCategory(post, slug) {
  return getCategories(post).some(
    (category) => category.slug === slug
  );
}

function getCategory(post) {
  const categories = getCategories(post);

  return (
    categories.find((category) => category.slug !== "uncategorized")
      ?.name || "Glazba"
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
              loading="lazy"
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
                    __html: post.title?.rendered || "Bez naslova",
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
    const controller = new AbortController();

    async function fetchPosts() {
      try {
        const params = new URLSearchParams({
          status: "publish",
          per_page: "100",
          orderby: "date",
          order: "desc",
          _embed: "author,wp:term,wp:featuredmedia",
          _fields:
            "id,slug,title,excerpt,categories,_embedded,_links",
        });

        const response = await fetch(
          `${API_URL}?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Objave trenutačno nisu dostupne.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("WordPress nije vratio ispravan popis objava.");
        }

        const myPosts = data.filter((post) => {
          return (
            normalizeName(getAuthorName(post)) ===
            normalizeName(AUTHOR_NAME)
          );
        });

        setPosts(myPosts);
        setError("");
      } catch (err) {
        if (err.name === "AbortError") return;

        console.error("Greška pri dohvaćanju objava:", err);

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

  return (
    <section className="blog-objave">
      <div className="container">

        {/* REDOVNI BLOG */}
        <div className="blog-naslov-sekcije">
          <p className="nadnaslov">IZ SVIJETA GLAZBE I MEDIJA</p>
          <h2>Najnovije objave</h2>
          <p>
            Priče, susreti i zanimljivosti koje vrijedi podijeliti.
          </p>
        </div>

        {featuredPost ? (
          <>
            <article className="blog-istaknuto">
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
                <span className="blog-kategorija">
                  {getCategory(featuredPost)}
                </span>

                <h3>
                  <Link to={`/blog/${featuredPost.slug}`}>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: featuredPost.title?.rendered || "",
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
        </section>

        {/* GLAZBENI KVIZ */}
        <section className="blog-posebna-sekcija blog-kviz-sekcija">
          <div className="blog-naslov-sekcije">
            <p className="nadnaslov">UČI I PROVJERI ZNANJE</p>
            <h2>Glazbeni kviz</h2>
            <p>
              Koliko poznajete glazbu, njezinu povijest,
              instrumente i zanimljivosti? Provjerite svoje
              znanje kroz interaktivni glazbeni izazov.
            </p>
          </div>

          <Kviz />

          {quizPosts.length > 0 && (
            <div className="blog-kviz-clanci">
              <div className="blog-naslov-sekcije">
                <p className="nadnaslov">SAZNAJ VIŠE</p>
                <h2>Glazbene zanimljivosti</h2>
              </div>

              <BlogCards posts={quizPosts} />
            </div>
          )}
        </section>

      </div>
    </section>
  );
}

export default Blog;
