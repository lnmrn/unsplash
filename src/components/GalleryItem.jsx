function GalleryItem({ url, setSelectedImg, alt }) {
  return (
    <img
      src={url}
      className="image"
      alt={alt}
      onClick={() => setSelectedImg(url)}
    />
  );
}

export default GalleryItem;
