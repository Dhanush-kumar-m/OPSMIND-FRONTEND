function CitationCard({ source }) {
  return (
    <div className="citation-card">
      <div><strong>📄 File:</strong> {source.filename}</div>
      <div><strong>📑 Page:</strong> {source.pageNumber}</div>
      {source.score !== undefined && (
        <div><strong>🔢 Score:</strong> {source.score.toFixed(2)}</div>
      )}
    </div>
  );
}

export default CitationCard;
