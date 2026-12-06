
import { useState, useEffect } from "react";
import "../styles/blog.css";
import { Link } from "react-router-dom";

const API_URL =
  "https://front6.edukacija.online/backend/wp-json/wp/v2/posts";

const AUTHOR_NAME = "Mateja Rojko";

function normalizeName(name) {
  return (name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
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

  const getCategory = (post) => {
    const terms = post._embedded?.["wp:term"]?.flat() || [];
    const category = terms.find(
      (term) => term.taxonomy === "category"
    );

    return category?.name || "Glazba";
  };

  const getImage = (post) => {
    return (
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
      "/slike/galerija1.jpg"
    );
  };

  const getTitle = (post) => {
    return post.title?.rendered?.replace(/<[^>]*>/g, "") || "Bez naslova";
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("hr-HR");
  };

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

  const featuredPost = posts[0];
  const otherPosts = posts.slice(1);

  return (
    <section className="blog-objave">
      <div className="container">
        <div className="blog-naslov-sekcije">
          <p className="nadnaslov">IZ SVIJETA GLAZBE I MEDIJA</p>

          <h2>Najnovije objave</h2>

          <p>
            Priče, susreti i zanimljivosti koje vrijedi podijeliti.
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="blog-status">
            Trenutačno nema objavljenih članaka autorice Mateje Rojko.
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

            {/* OSTALE OBJAVE */}
            {otherPosts.length > 0 && (
              <div className="blog-mreza">
                {otherPosts.map((post) => (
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
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default Blog;
