import PoemCard from './PoemCard';

export default function PoemGrid({ poems }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {poems.map((poem) => (
        <PoemCard key={poem._id} poem={poem} />
      ))}
    </div>
  );
}