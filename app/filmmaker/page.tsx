import { getFilmProjects } from '@/lib/getFilmProjects';
import PortfolioClient from '@/components/PortfolioClient';

export default function PortfolioPage() {
  const films = getFilmProjects();
  return <PortfolioClient initialFilms={films} />;
}
