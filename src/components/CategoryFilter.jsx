import styles from './CategoryFilter.module.css'

function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className={styles.filter} role="group" aria-label="Filtrar servicios por categoría">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`${styles.chip} ${selectedCategory === category ? styles.active : ''}`}
          aria-pressed={selectedCategory === category}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
