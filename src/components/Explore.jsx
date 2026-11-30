import { references } from '../data.js';
import { Search } from './Icons.jsx';
import PostGrid from './PostGrid.jsx';
import SearchHistory from './SearchHistory.jsx';

export default function Explore({ searching, pointed, onSearch, onOpen }) {
  return (
    <main className="page explore">
      <div className="search">
        <button type="button" className={`search-bar${pointed?.id === 'search-bar' ? ' is-pointed' : ''}`}
          data-target="search-bar" onClick={onSearch} aria-expanded={searching}>
          <Search size={16} /><span>검색</span>
        </button>
        {searching && <SearchHistory items={references} />}
      </div>
      <PostGrid onOpen={onOpen} />
    </main>
  );
}
