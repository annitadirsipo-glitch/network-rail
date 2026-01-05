import React, { useEffect, useMemo, useState } from "react";
import styles from "./Faq.module.css";
import accordionStyles from "./FaqQandA.module.css";

export const faqSections = {
  general: [
    {
      id: 1,
      question: "What do I need to know?",
      answerParts: [
        "Review the relevant standard for your role, any linked guidance, and your local procedures. If you're unsure, check with your line manager or the standards owner listed on the document.",
      ],
    },
    {
      id: 2,
      question: "Where can I find the standard for standards?",
      answerParts: [
        'The standards governance framework is published in the library under governance documents. Search for the governance or "standard for standards" title to access the latest version.',
      ],
    },
    {
      id: 3,
      question: "How do Network Rail contractors and suppliers access our standards?",
      answerParts: [
        "External parties receive access via approved supplier portals or shared repositories. If a supplier needs access, request it through your contract manager or the standards owner.",
      ],
    },
    {
      id: 4,
      question: "How am I briefed on standard changes?",
      answerParts: [
        "Major changes are communicated through formal briefings, email bulletins, and manager cascades. Check the change notes on each standard and your local communications for any required actions.",
      ],
    },
    {
      id: 5,
      question: 'Can I find out what standards are in the "pipeline" to be developed or changed?',
      answerParts: [
        "Planned and in-progress changes are tracked in the standards roadmap. Contact the standards owner or governance team to confirm status and expected publication dates.",
      ],
    },
    {
      id: 6,
      question: "My team cannot achieve what is written in a standard, what do I do?",
      answerParts: [
        "Escalate the issue to your line manager and the standards owner. They can advise on acceptable alternatives, risk assessments, or whether a variation request is needed.",
      ],
    },
    {
      id: 7,
      question: "I've been told I need access to Standards Variations Tracker, how do I get this?",
      answerParts: [
        "Access is granted via the standards governance team. Submit an access request through your local process or ask the standards owner to sponsor your access.",
      ],
    },
  ],
  "steering-groups": [
    {
      id: 1,
      question:
        "Is there a list of Steering Groups? Who do I inform if I find an error in a standard, or if I want to propose a change?",
      answerParts: [
        "Steering Groups are listed in the standards library metadata. To report an error or suggest a change, contact the document owner shown in the record or raise a change request through your usual standards governance channel.",
      ],
    },
    {
      id: 2,
      question: "Who represents Network Rail at the RSSB standard subject committees and what are the deadline dates?",
      answerParts: [
        "Committee representatives are nominated by the standards governance team. Meeting cycles and submission deadlines are published in the committee calendar; contact the governance team for the current schedule.",
      ],
    },
  ],
  legal: [
    {
      id: 1,
      question: "How do I confirm a standard meets legal or regulatory obligations?",
      answerParts: [
        "Check the compliance section of the standard and consult your safety/compliance lead. If needed, request a legal review to confirm alignment with current regulations.",
      ],
    },
    {
      id: 2,
      question: "What if applying a standard conflicts with a statutory requirement?",
      answerParts: [
        "Raise the conflict immediately with the standard owner and your legal or compliance lead. They will advise on mitigation, escalation, or updating the standard.",
      ],
    },
  ],
  other: [
    {
      id: 1,
      question: "How do I request training on using the standards library?",
      answerParts: [
        "Ask your line manager to book a session with the standards governance or training team, or register for the next available familiarisation course.",
      ],
    },
    {
      id: 2,
      question: "Who approves access for a new joiner or contractor?",
      answerParts: [
        "Access is typically approved by the hiring manager and sponsored by the standards owner or governance team. Submit an access request through your local onboarding process.",
      ],
    },
  ],
};

const SOURCE_ICON = (
  <span className={styles.linkIcon} aria-hidden="true">
    <svg
      focusable="false"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1-1.39 3.1-3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"></path>
    </svg>
  </span>
);

const fetchMicrolinkData = async (url) => {
  const apiUrl = `https://api.microlink.io/?url=${encodeURIComponent(
    url
  )}&screenshot=true&meta=true`;

  try {
    const response = await fetch(apiUrl);
    const json = await response.json();

    if (json.status === "success") {
      return { url, data: json.data };
    }
  } catch (error) {
    return { url, error: error.message || "Unknown error" };
  }

  return { url, error: "Unable to load data" };
};

const SourceListItem = ({ item }) => {
  const data = item.data;
  const hasError = item.error || !data;

  const domain = useMemo(() => {
    if (!data?.url) return "";
    try {
      return new URL(data.url).hostname.replace("www.", "");
    } catch (err) {
      return "";
    }
  }, [data?.url]);

  if (hasError) {
    return (
      <li className={styles.sourceListItem}>
        <div
          className={styles.loadingText}
          style={{ padding: "20px", textAlign: "center", color: "#d93025" }}
        >
          Failed to load: {item.url}
        </div>
      </li>
    );
  }

  const dateString = data.date
    ? new Date(data.date).toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  const previewImage =
    data.screenshot?.url ||
    data.image?.url ||
    "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 82 82%22%3E%3Crect width=%2282%22 height=%2282%22 fill=%22%23f0f0f0%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 font-family=%22Arial%22 font-size=%2210%22 fill=%22%23999%22%3ENo Image%3C/text%3E%3C/svg%3E";

  const logoSrc =
    data.logo?.url ||
    "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22%23666%22%3E%3Cpath d=%22M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z%22/%3E%3C/svg%3E";

  const description =
    data.description && data.description.length > 120
      ? `${data.description.substring(0, 120)}...`
      : data.description || "No description available";

  return (
    <li className={styles.sourceListItem}>
      <a
        className={styles.sourceListItemLink}
        aria-label={data.title || "Source"}
        href={data.url}
        target="_blank"
        rel="noreferrer"
      ></a>
      <div className={styles.sourceListItemContent}>
        <div className={styles.sourceTextColumn}>
          <div className={styles.sourceTitle}>
            {data.title || "No title available"}
          </div>
          {dateString ? (
            <div className={styles.sourceMetaRow}>
              <span className={styles.sourceMetaText}>{dateString}</span>
            </div>
          ) : null}
          <div className={styles.sourceMetaRow}>
            <span className={styles.sourceMetaText}>{description}</span>
          </div>
          <div className={styles.publisherRow}>
            <div className={styles.publisherLogo} aria-hidden="true">
              <img
                style={{ height: 16, width: 16, background: "#fff" }}
                alt=""
                src={logoSrc}
              />
            </div>
            <div className={styles.publisherName}>{data.publisher || domain}</div>
          </div>
        </div>
        <div className={styles.thumbnailColumn}>
          <img
            src={previewImage}
            alt=""
            className={styles.thumbnailImage}
            height="82"
            width="82"
          />
        </div>
      </div>
    </li>
  );
};

const FaqQandA = ({ activeSection }) => {
  const [expandedId, setExpandedId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalItems, setModalItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const toggleAccordion = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const openSourcesModal = async (urls) => {
    setModalOpen(true);
    setLoading(true);
    document.body.style.overflow = "hidden";

    const results = await Promise.all(urls.map((url) => fetchMicrolinkData(url)));
    setModalItems(results);
    setLoading(false);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalItems([]);
    document.body.style.overflow = "";
  };

  useEffect(() => {
    if (!modalOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  return (
    <>
      <div className={accordionStyles.accordion}>
        {(faqSections[activeSection] || faqSections.general).map((item) => {
          const expanded = expandedId === item.id;
          return (
            <div
              className={accordionStyles.accordionItem}
              data-expanded={expanded}
              key={item.id}
            >
              <div
                className={accordionStyles.accordionHeader}
                onClick={() => toggleAccordion(item.id)}
              >
                <div className={accordionStyles.accordionQuestion}>{item.question}</div>
                <div className={accordionStyles.accordionArrow} aria-hidden="true"></div>
              </div>
              <div className={accordionStyles.accordionContent}>
                <div className={accordionStyles.accordionAnswer}>
                  {item.answerParts.map((part, idx) => {
                    if (typeof part === "string") {
                      return <React.Fragment key={idx}>{part}</React.Fragment>;
                    }

                    if (part.type === "link") {
                      return (
                        <a
                          key={idx}
                          href="#"
                          className={styles.sourceLink}
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            openSourcesModal(part.urls);
                          }}
                        >
                          {part.label}
                          {SOURCE_ICON}
                        </a>
                      );
                    }

                    return null;
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        className={`${styles.modalOverlay}${modalOpen ? " active" : ""}`}
        onClick={closeModal}
      ></div>

      <div className={`${styles.sourcesModal}${modalOpen ? " active" : ""}`} id="sourcesModal">
        <div className={styles.sourcesModalContent}>
          <div className={styles.sourcesModalHeader}>
            <div aria-label="Links">Links</div>
            <div
              className={styles.modalCloseButton}
              aria-label="Close"
              role="button"
              tabIndex={0}
              onClick={closeModal}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") closeModal();
              }}
            >
              <span className={styles.closeIcon}>
                <svg
                  focusable="false"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path>
                </svg>
              </span>
            </div>
          </div>
          <ul className={styles.sourceList} id="sourcesList">
            {loading ? (
              <li className={styles.sourceListItem}>
                <div
                  className={styles.loadingText}
                  style={{ padding: "20px", textAlign: "center" }}
                >
                  Loading source data...
                </div>
              </li>
            ) : modalItems.length ? (
              modalItems.map((item, idx) => <SourceListItem item={item} key={item.url || idx} />)
            ) : (
              <li className={styles.sourceListItem}>
                <div
                  className={styles.loadingText}
                  style={{ padding: "20px", textAlign: "center" }}
                >
                  Select a highlighted source to view details.
                </div>
              </li>
            )}
          </ul>
        </div>
      </div>
    </>
  );
};

export default FaqQandA;
