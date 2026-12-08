import ProductCard from './ProductCard'
import Carousel from './Carousel'
import { banners } from '../data/banners'

const sortOptions = ['New', 'Price Ascending', 'Price Descending', 'Rating']

function Home({ products, search, onSearch, sortBy, onSort }) {
    return (
        <div>
            <div className="bg-linear-to-r from-pink-500 to-orange-400 p-4">
                <p className="text-xl font-extrabold text-white">Lazada</p>
                <input
                    value={search}
                    onChange={(e) => onSearch(e.target.value)}
                    placeholder="Search products..."
                    className="mt-2 w-full rounded-full bg-white px-4 py-2 text-sm outline-none"
                />
            </div>

            <Carousel slides={banners} />

            <div className="flex gap-2 overflow-x-auto px-4 py-3">
                {sortOptions.map((option) => (
                    <button
                        key={option}
                        onClick={() => onSort(option)}
                        className={`whitespace-nowrap rounded-full border px-4 py-1 text-sm ${
                            sortBy === option ? 'border-pink-500 bg-pink-500 text-white' : 'border-gray-300 bg-white text-gray-600'
                        }`}
                    >
                        {option}
                    </button>
                ))}
            </div>

            {products.length === 0 && <p className="p-8 text-center text-gray-500">No products found.</p>}

            <div className="grid grid-cols-2 gap-3 px-4">
                {products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    )
}

export default Home
