import { Deck } from './components/Deck';
import { slides } from './slides';

export default function App() {
  return <Deck slides={slides} title="Walkthrough - Field View & Project Mosaic" />;
}
