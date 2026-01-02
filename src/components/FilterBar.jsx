const FilterBar = ({ category, setCategory, difficulty, setDifficulty }) => {
  return (
    <div className="flex space-x-4 mb-4">
      <select value={category} onChange={e => setCategory(e.target.value)} className="border p-2 rounded">
        <option value="">All Categories</option>
        <option value="Web Development">Web Development</option>
        <option value="Data Science">Data Science</option>
        <option value="AI/ML">AI/ML</option>
      </select>
      <select value={difficulty} onChange={e => setDifficulty(e.target.value)} className="border p-2 rounded">
        <option value="">All Levels</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>
    </div>
  );
};

export default FilterBar;
