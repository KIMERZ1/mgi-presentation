import { Search } from './Icons.jsx';
import PostGrid from './PostGrid.jsx';

export default function Explore({ onOpen }) {
  return (
    <main className="page explore">
      <div className="search-bar"><Search size={16} /><span>검색</span></div>
      <PostGrid onOpen={onOpen} />
    </main>
  );
}
