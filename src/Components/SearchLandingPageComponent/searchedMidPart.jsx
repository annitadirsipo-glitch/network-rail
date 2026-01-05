import React from "react";
import sortIcon from "./../../assets/icons/sort.svg";
import attachmentIcon from "./../../assets/icons/attachment.svg";
import aiSearchIcon from "./../../assets/icons/ai-search.svg";

function SearchedMidPart({
  results = [],
  loading = false,
  error = null,
  totalCount = 0,
  currentPage = 1,
  perPage = 4,
  onPageChange,
  onSizeChange,
}) {
  const formatDate = (d) => {
    if (!d) return "";
    const date = new Date(d);
    return isNaN(date) ? d : date.toLocaleDateString();
  };

  // If backend doesn't provide totalCount (or it equals 0), fall back to client-side total
  const effectiveTotal = totalCount > 0 ? totalCount : results.length;
  const totalPages = Math.max(1, Math.ceil(effectiveTotal / perPage));

  // Pagination button limit
  const maxButtons = 5;

  const getPageNumbers = () => {
    if (totalPages <= maxButtons)
      return Array.from({ length: totalPages }, (_, i) => i + 1);

    let startPage = Math.max(
      1,
      currentPage - Math.floor(maxButtons / 2)
    );
    let endPage = startPage + maxButtons - 1;

    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = endPage - maxButtons + 1;
    }

    return Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);
  };

  const visiblePages = getPageNumbers();

  const serverPaged = totalCount > 0 && results.length <= perPage && results.length !== effectiveTotal;
  const paginatedResults = serverPaged
    ? results
    : results.slice((currentPage - 1) * perPage, currentPage * perPage);

  // helpers to safely call parent handlers
  const safeSetPage = (newPage) => {
    const clamped = Math.max(1, Math.min(totalPages, newPage));
    if (clamped === currentPage) return;
    if (typeof onPageChange === "function") onPageChange(clamped);
  };

  const safeSetSize = (newSize) => {
    if (typeof onSizeChange === "function") onSizeChange(Number(newSize));
  };

  const formatPercentage = (value) => {
  if (value === null || value === undefined || isNaN(value)) return "N/A";
  return Number(value).toFixed(2);
};

  return (
    <div>
      <main className="results-section">

        <div className="top-results-header">
          <div className="top-results">
            <p>Top Results</p>
            <span className="results-count">
              Found {effectiveTotal} Results
            </span>
          </div>

          <div className="sort-box">
            <label className="sort-icon">
              <img src={sortIcon} alt="sort icon" />
              Sort by
            </label>
            <select>
              <option>Most Relevant</option>
              <option>Latest</option>
              <option>A–Z</option>
            </select>
          </div>
        </div>

        {loading && <div>Loading results...</div>}
        {error && <div style={{ color: "red" }}>{error}</div>}

        {!loading &&
          !error &&
          paginatedResults.map((r, idx) => (
            <div
              className="result-card"
              key={r.id ?? idx}
            >
              <h3>{r.code ?? r.title ?? "Untitled"}</h3>
              <a href={r.url ?? "#"} target="_blank" rel="noreferrer">
                {r.url ?? r.description ?? "No title available"}
              </a>

              <div className="meta">
                <span>Updated {formatDate(r.updatedAt ?? r.updated)}</span>
                <span>{r.category ?? "Unknown"}</span>
              </div>

              <div className="card-attached">
                <div
                  className={`card-attachment ${(r.attachmentsCount ?? r.attachments?.length ?? 0) > 0
                      ? "active"
                      : ""
                    }`}
                >
                  <img src={attachmentIcon} alt="attachment icon" />
                  <span>
                    {r.attachmentsCount ?? r.attachments?.length ?? 0} attachments
                  </span>
                </div>

                <div className="ai-search-result">
                  <img src={aiSearchIcon} alt="ai search icon" />
                  <span>AI Relevancy:</span>
                  <span>{formatPercentage(r.aiRelevancy)}%</span>
                </div>
              </div>
            </div>
          ))}

        {/* Pagination section (UI unchanged) */}
        {totalPages > 1 && (
          <div className="pagination-container">

            <div className="results-control">
              <label htmlFor="results-count">Showing:</label>

              <select
                id="results-count"
                className="results-select"
                value={perPage}
                onChange={(e) => safeSetSize(e.target.value)}
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={30}>30</option>
                <option value={40}>40</option>
                <option value={50}>50</option>
              </select>

              <label className="Pagin">
                {currentPage} of {totalPages}
              </label>
            </div>

            <div className="pagination-controls">
              <button
                className="page-btn prev"
                onClick={() => safeSetPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Prev
              </button>

              {visiblePages.map((p) => (
                <button
                  key={p}
                  className={`page-number ${p === currentPage ? "active" : ""}`}
                  onClick={() => safeSetPage(p)}
                >
                  {p}
                </button>
              ))}

              <button
                className="page-btn next"
                onClick={() => safeSetPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}

export default SearchedMidPart;