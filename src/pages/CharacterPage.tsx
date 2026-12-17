type CharacterPageProps = {
  characterId: number;
};

const CharacterPage = ({ characterId }: CharacterPageProps) => {
  return (
    <main>
      <h1>Character</h1>
      <p>Character ID: {characterId}</p>
    </main>
  );
};

export default CharacterPage;
