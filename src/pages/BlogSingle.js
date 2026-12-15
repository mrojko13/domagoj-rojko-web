
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../styles/blog-single.css";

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

function BlogSingle() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    setPost(null);

    fetch(`${API_URL}?slug=${encodeURIComponent(id)}&_embed`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Članak nije moguće učitati.");
        }
        return res.json();
      })
      .then((data) => {
        const matchingPost = data.find((item) => {
          const authorName = item._embedded?.author?.[0]?.name;

          return (
            normalizeName(authorName) === normalizeName(AUTHOR_NAME)
          );
        });

        if (!matchingPost) {
          throw new Error("Traženi članak nije pronađen.");
        }

        setPost(matchingPost);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Greška pri dohvaćanju članka:", err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <section className="blog-single">
        <div className="container">
          <p>Učitavanje članka...</p>
        </div>
      </section>
    );
  }

  if (error || !post) {
    return (
      <section className="blog-single">
        <div className="container">
          <h2>Članak nije pronađen</h2>
          <p>{error}</p>
          <Link to="/blog" className="blog-link">
            POVRATAK NA BLOG
          </Link>
        </div>
      </section>
    );
  }

  const image =
    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  const terms = post._embedded?.["wp:term"]?.flat() || [];

  const category = terms.find(
    (term) => term.taxonomy === "category"
  );

  return (
    <article className="blog-single">
      <Helmet>
  <title>
    {post.title.rendered.replace(/<[^>]*>/g, "")} | Domagoj Rojko
  </title>
  <meta
    name="description"
    content={
      post.excerpt?.rendered
        ?.replace(/<[^>]*>/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 155) ||
      "Pročitajte glazbenu priču na blogu Domagoja Rojka."
    }
  />
</Helmet>
      <div className="container">
        <Link to="/blog" className="blog-povratak">
          ← POVRATAK NA BLOG
        </Link>

        <div className="blog-single-zaglavlje">
          <span className="blog-kategorija">
            {category?.name || "Glazba"}
          </span>

          <h1
            dangerouslySetInnerHTML={{
              __html: post.title.rendered,
            }}
          />

          <p className="blog-datum">
            {new Date(post.date).toLocaleDateString("hr-HR")}
          </p>
        </div>

        {image && (
          <div className="blog-single-slika">
            <img src={image} alt="" />
          </div>
        )}

        <div
          className="blog-single-sadrzaj"
          dangerouslySetInnerHTML={{
            __html: post.content.rendered,
          }}
        />

        <div className="blog-single-dno">
          <Link to="/blog" className="blog-link">
            POVRATAK NA SVE OBJAVE
          </Link>
        </div>
      </div>
    </article>
  );
}

export default BlogSingle;
