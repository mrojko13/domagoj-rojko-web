
import { useState, useEffect } from "react";
import "../styles/blog.css";
import { Link } from "react-router-dom";

const API_URL =
  "https://front6.edukacija.online/backend/wp-json/wp/v2/posts";

function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}?_embed&per_page=100`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Objave trenutačno nisu dostupne.");
        }
        return res.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Greška pri dohvaćanju objava:", err);
        setError("Trenutačno nije moguće učitati članke. Pokušajte ponovno kasnije.");
        setLoading(false);
      });
  }, []);

  const getCategory = (post) => {
    const terms = post._embedded?.["wp:term"]?.flat() || [];
    const category = terms.find((term) => term.taxonomy === "category");

    return category?.name || "Glazba";
  };

  const getImage = (post, fallback) => {
    return (
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || fallback
    );
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("hr-HR");
  };

  if (loading) {
    return (
      <section className="blog-objave">
        <div className="container">
          <p>Učitavanje članaka...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="blog-objave">
        <div className="container">
          <p>{error}</p>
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
          <p>Trenutačno nema objavljenih članaka.</p>
        ) : (
          <>
            {/* ISTAKNUTA OBJAVA */}
            <article className="blog-istaknuto">
              <div className="blog-istaknuto-slika">
                <img
                  src={getImage(featuredPost, "/slike/galerija1.jpg")}
                  alt={featuredPost.title.rendered.replace(/<[^>]*>/g, "")}
                />
              </div>

              <div className="blog-istaknuto-tekst">
                <span className="blog-kategorija">
                  {getCategory(featuredPost)}
                </span>

                <h3
                  dangerouslySetInnerHTML={{
                    __html: featuredPost.title.rendered,
                  }}
                />

                <p
                  dangerouslySetInnerHTML={{
                    __html: featuredPost.excerpt.rendered,
                  }}
                />

                <p className="blog-datum">
                  {formatDate(featuredPost.date)}
                </p>

                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="blog-link"
                >
                  PROČITAJ VIŠE
                </Link>
              </div>
            </article>

            {/* OSTALE OBJAVE */}
            <div className="blog-mreza">
              {otherPosts.map((post) => (
                <article className="blog-kartica" key={post.id}>
                  <img
                    src={getImage(post, "/slike/galerija2.jpg")}
                    alt={post.title.rendered.replace(/<[^>]*>/g, "")}
                  />

                  <div className="blog-kartica-tekst">
                    <span className="blog-kategorija">
                      {getCategory(post)}
                    </span>

                    <h3
                      dangerouslySetInnerHTML={{
                        __html: post.title.rendered,
                      }}
                    />

                    <p
                      dangerouslySetInnerHTML={{
                        __html: post.excerpt.rendered,
                      }}
                    />

                    <p className="blog-datum">
                      {formatDate(post.date)}
                    </p>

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
          </>
        )}

      </div>
    </section>
  );
}

export default Blog;
