import React, { useEffect, useState } from "react";
import "./searchedPage.css";
import searchedLeftPart from "./searchedLeftPart";
import SearchedMidPart from "./searchedMidPart";
import searchedRightPart from "./searchedRightPart";
import searchIcon from "./../../assets/icons/ic_sharp-search.svg";
import { useSearchParams } from "react-router-dom";
import aiSummaryIcon from "./../../assets/icons/aiSummary.svg";
import { useAuthenticatedApi } from "../../auth";

export default function SearchedPage() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search");

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const { callProtectedApi, apiBaseUrl } = useAuthenticatedApi();

  // Fetch search results using backend API
  const fetchSearchResults = async (q, page = 1, size = 10) => {
    if (!q?.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const url = `${apiBaseUrl}/api/v1/documents/search?q=${encodeURIComponent(
        q
      )}&page=${page}&size=${size}`;

      const response = await callProtectedApi(
        url,
        {
          headers: { "Content-Type": "application/json" }
        });

      const data = await response.data;

      if (!data?.success) {
        throw new Error(`Search GET failed: ${response.status}`);
      }

      const mappedResults = (data.documents || []).map((doc) => ({
        id: doc.id,
        title: doc.name,
        url: doc.url,
        attachmentsCount: doc.attachments?.length ?? 0,
        aiRelevancy: doc.score ?? null,
        category: doc.category ?? null,
        updated: doc.updated ?? doc.updatedAt ?? null,
        _raw: doc,
      }));

      // Update UI state (fall back to request values if API doesn't return them)
      setResults(mappedResults);
      setTotalCount(data.totalCount ?? mappedResults.length);
      setCurrentPage(data.page ?? page);
      setPerPage(data.size ?? size);
    } catch (err) {
      setError(err.message || "Search Error");
    } finally {
      setLoading(false);
    }
  };

  // Auto-search when query param exists
  useEffect(() => {
    if (searchQuery) {
      setQuery(searchQuery);
      fetchSearchResults(searchQuery, 1, perPage);
    }

  }, [searchQuery]);

  // Handle search button
  const handleSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchSearchResults(query, 1, perPage);
  };

  // AI summary placeholder (replace with real AI response when available)
  const aiSummaryText =
    (query || searchQuery)
      ? `Based on your search "${query || searchQuery}", here are the most relevant standards and sections that describe grounding methods, testing frequency, and compliance rules.`
      : "";

  return (
    <div className="page-container">
      <div className="breadcrumbs">Home &gt; Search Results</div>
      <h1 className="page-title">Search Results</h1>
      <div className="content-container">
        <div>
          <form className="search-form" onSubmit={handleSubmit}>
            <div className="search-input">
              <span className="icon-left">
                <button
                  type="submit"
                  className="icon-button"
                  aria-label="Search"
                  disabled={loading}
                >
                  <img src={searchIcon} alt="Search" />
                </button>
              </span>

              <input
                type="text"
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>
          </form>

          {/* AI Summary: show when there's a query or results */}
          {(aiSummaryText || results.length > 0) && (
            <div className="ai-summary" role="region" aria-label="AI Summary">
              <div className="ai-summary-box">
                <img src={aiSummaryIcon} alt="aiSummary" />
                <div className="ai-summary-content">
                  <div className="ai-summary-title"><strong>AI Summary:</strong></div>
                  <div className="ai-summary-text">{aiSummaryText}</div>
                </div>
              </div>
            </div>
          )}

          <div className="layout">
            {searchedLeftPart()}
            <SearchedMidPart
              results={results}
              loading={loading}
              error={error}
              totalCount={totalCount}
              perPage={perPage}
              currentPage={currentPage}
              onPageChange={(newPage) => {
                setCurrentPage(newPage);
                fetchSearchResults(query, newPage, perPage);
              }}
              onSizeChange={(newSize) => {
                setPerPage(newSize);
                setCurrentPage(1);
                fetchSearchResults(query, 1, newSize);
              }}
            />

            <div></div>
          </div>
        </div>
        {searchedRightPart()}
      </div>
    </div>
  );
}
