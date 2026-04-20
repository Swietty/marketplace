import { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [images, setImages] = useState([]);
  const [video, setVideo] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files);

    if (files.length + images.length > 10) {
      alert("Maximal 10 Bilder erlaubt");
      return;
    }

    setImages([...images, ...files]);
  };

  const handleVideoChange = (e) => {
    setVideo(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const product = {
      title,
      category,
      condition,
      description,
      price,
      images,
      video,
    };

    console.log("Produkt:", product);
  };

  return (
    <div className="container">
      <h2 className="title">Artikel hochladen</h2>

      <form onSubmit={handleSubmit}>
        {/* Bilder */}
        <div className="block">
          <label className="label">Bilder (max. 10)</label>
          <input type="file" multiple accept="image/*" onChange={handleImagesChange} />

          <div className="preview">
            {images.map((img, i) => (
              <img
                key={i}
                src={URL.createObjectURL(img)}
                alt=""
                className="image"
              />
            ))}
          </div>
        </div>

        {/* Видео */}
        <div className="block">
          <label className="label">Video</label>
          <input type="file" accept="video/*" onChange={handleVideoChange} />

          {video && (
            <video
              src={URL.createObjectURL(video)}
              controls
              className="video"
            />
          )}
        </div>

        {/* Название */}
        <div className="block">
          <input
            type="text"
            placeholder="Titel"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input"
            required
          />
        </div>

        {/* Категория */}
        <div className="block">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="select"
            required
          >
            <option value="">Kategorie wählen</option>
            <option value="kleidung">Kleidung</option>
            <option value="elektronik">Elektronik</option>
            <option value="moebel">Möbel</option>
          </select>
        </div>

        {/* Состояние */}
        <div className="block">
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="select"
            required
          >
            <option value="">Zustand wählen</option>
            <option value="neu">Neu</option>
            <option value="fast_neu">Fast Neu</option>
            <option value="sehr_gut">Sehr gut</option>
            <option value="gut">Gut</option>
            <option value="getragen">Getragen</option>
          </select>
        </div>

        {/* Описание */}
        <div className="block">
          <textarea
            placeholder="Beschreibung"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="textarea"
          />
        </div>

        {/* Цена */}
        <div className="block">
          <input
            type="number"
            placeholder="Preis (€)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="input"
            required
          />
        </div>

        <button type="submit" className="button">
          Hochladen
        </button>
      </form>
    </div>
  );
}

export default Dashboard;