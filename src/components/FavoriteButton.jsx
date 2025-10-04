export default function FavoriteButton({ isFavorite, onToggle }) {
  return (
    <button onClick={onToggle}>
      {isFavorite ? "★ Ta bort från favoriter" : "☆ Lägg till i favoriter"}
    </button>
  );
}