import "../styles/SummaryPreview.css";

export default function SummaryPreview({ data }) {
  return (
    <div>
      <div className="result-section">
        <h3>The Core Summary</h3>
        <p>{data.summary}</p>
      </div>

      <div className="result-section">
        <h3 className="preview-heading-highlights">
          Key Highlights & Insights
        </h3>
        <ul className="preview-list">
          {data.keyPoints?.map((point, index) => (
            <li key={index} className="preview-list-item">
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="result-section">
        <h3 className="preview-heading-catch">The Catch (Red Flags)</h3>
        <p>{data.catch}</p>
      </div>

      <div className="result-section">
        <h3 className="preview-heading-actions">Action Items</h3>
        <ul className="preview-list">
          {data.actionItems?.length > 0 ? (
            data.actionItems.map((item, index) => (
              <li key={index} className="preview-list-item">
                {item}
              </li>
            ))
          ) : (
            <p className="preview-empty-actions">No required actions.</p>
          )}
        </ul>
      </div>
    </div>
  );
}
