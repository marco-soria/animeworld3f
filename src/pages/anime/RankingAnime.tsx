import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useEffect, useState } from "react";
import { IconContext } from "react-icons";
import { FaStar } from "react-icons/fa";

import "./RankingAnime.css";

interface AnimeImages {
  jpg: {
    large_image_url: string;
  };
}

interface Anime {
  rank: number;
  title: string;
  score: number;
  synopsis: string;
  images: AnimeImages;
}

const RankingAnime = () => {
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [selectedSynopsis, setSelectedSynopsis] = useState<string>("");
  const [selectedTitle, setSelectedTitle] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleSynopsisClick = (synopsis: string, title: string): void => {
    const cleanedSynopsis = JSON.stringify(synopsis)
      .replace(/\\"/g, '"')
      .replace(/\\n/g, "<br>");
    setSelectedSynopsis(cleanedSynopsis);
    setSelectedTitle(title);
    setIsModalOpen(true);
  };

  useEffect(() => {
    const url = "https://api.tenrai.org/v1/top/anime";
    const targetTop = 12;

    const getAnime = async () => {
      try {
        // La API puede devolver ranks desordenados o con huecos en lotes pequeños.
        const response = await fetch(`${url}?limit=25`);
        const data = await response.json();

        // Dedupe por rank, ordenar y tomar solo el top objetivo.
        const uniqueByRank = new Map<number, Anime>();

        data.data.forEach((anime: Anime) => {
          if (!uniqueByRank.has(anime.rank)) {
            uniqueByRank.set(anime.rank, anime);
          }
        });

        const normalizedTop = Array.from(uniqueByRank.values())
          .filter((anime) => anime.rank <= targetTop)
          .sort((a, b) => a.rank - b.rank)
          .slice(0, targetTop);

        setAnimeList(normalizedTop);
      } catch (error) {
        console.error("Error getting anime:", error);
      }
    };

    getAnime();
  }, []);

  return (
    <section className="container-fluid mb-4">
      <IconContext.Provider value={{ color: "#C21292", size: "24px" }}>
        <div className="row" id="row-ranking">
          <div
            className="col-md-12 d-flex align-items-center"
            style={{ border: "solid 3px" }}
          >
            <FaStar className="mb-1" />
            <h2 className="fs-2" style={{ margin: "0px 5px" }}>
              Ranking
            </h2>
            <FaStar className="mb-1" />
          </div>
        </div>
      </IconContext.Provider>

      <div className="row" id="row-ranking">
        {animeList.map((result) => {
          return (
            <div
              key={`${result.rank}-${result.title}`}
              className="col-md-3 mt-3 g-2"
            >
              <div className="card formbg">
                <img
                  className="card border-0"
                  style={{ maxHeight: "40vh", objectFit: "cover" }}
                  src={result.images.jpg.large_image_url}
                  alt={result.title}
                />
                <div className="card-body text-center">
                  <h6 className="text-title fs-4" style={{ color: "#9500ff" }}>
                    N. {result.rank}
                  </h6>
                  <h4
                    className="text-title"
                    style={{
                      color: "#9500ff",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {result.title}
                  </h4>
                  <p className="text-title fs-5">Score: {result.score}</p>
                  <button
                    type="button"
                    className="btn btn-secondary animebutton"
                    onClick={() =>
                      handleSynopsisClick(result.synopsis, result.title)
                    }
                  >
                    Synopsis
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div
          className="modal fade show"
          id="synopsisModal"
          tabIndex={-1}
          aria-labelledby="synopsisModalLabel"
          aria-hidden="true"
          style={{ display: "block" }}
        >
          <div className="modal-dialog modal-dialog-centered modal-xl">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="synopsisModalLabel">
                  {selectedTitle}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                {/* Mostrar la sinopsis formateada */}
                <p dangerouslySetInnerHTML={{ __html: selectedSynopsis }}></p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsModalOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export { RankingAnime };
